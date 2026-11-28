import * as THREE from 'three';
import { liveRefs } from '../../state/dreamStore';
import { createEyeIrisTexture, createRetroGrassTexture } from '../proceduralTextures';
import { createCheckerboardMaterial } from '../shaders/checkerboardShader';
import { createSkyMaterial } from '../shaders/skyShader';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

interface MushroomEye {
  lids: THREE.Mesh;
  timer: number;
  closing: number;
}

export class Meadow1999Scene implements LiminalScene {
  public readonly id = 'meadow' as const;
  public readonly group = new THREE.Group();

  private skyMat: THREE.ShaderMaterial;
  private checkerMat: THREE.ShaderMaterial;
  private grassMat: THREE.MeshStandardMaterial;
  private rainbowMat: THREE.ShaderMaterial;
  private hemiLight: THREE.HemisphereLight;
  private dirLight: THREE.DirectionalLight;
  private portals: PortalDoor[] = [];
  private floatingOrbs: THREE.Mesh[] = [];
  private interactiveExtras: THREE.Object3D[] = [];
  private mushroomEyes: MushroomEye[] = [];

  constructor() {
    this.hemiLight = new THREE.HemisphereLight('#FFFCE8', '#8EE4AF', 1.2);
    this.group.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight('#FFFCE8', 1.12);
    this.dirLight.position.set(12, 22, 10);
    this.group.add(this.dirLight);

    // Sky dome with luminous cumulus clouds
    this.skyMat = createSkyMaterial();
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(145, 32, 24), this.skyMat);
    this.group.add(skyDome);

    // Saturated Rainbow Arc across the upper sky
    this.rainbowMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: 0.55 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float b = vUv.y;
          vec3 col = vec3(1.0, 0.3, 0.45);
          col = mix(col, vec3(1.0, 0.68, 0.25), smoothstep(0.12, 0.28, b));
          col = mix(col, vec3(0.98, 0.96, 0.38), smoothstep(0.28, 0.44, b));
          col = mix(col, vec3(0.42, 0.95, 0.62), smoothstep(0.44, 0.60, b));
          col = mix(col, vec3(0.32, 0.88, 1.0), smoothstep(0.60, 0.78, b));
          col = mix(col, vec3(0.75, 0.45, 1.0), smoothstep(0.78, 0.94, b));
          float edgeFade = sin(vUv.x * 3.14159) * smoothstep(0.0, 0.15, b) * smoothstep(1.0, 0.85, b);
          gl_FragColor = vec4(col, edgeFade * uOpacity);
        }
      `,
    });
    const rainbowGeo = new THREE.TorusGeometry(36, 1.55, 8, 64, Math.PI);
    const rainbow = new THREE.Mesh(rainbowGeo, this.rainbowMat);
    rainbow.position.set(2, 5, -48);
    this.group.add(rainbow);

    // Infinite checkerboard horizon plane
    this.checkerMat = createCheckerboardMaterial();
    const checkerPlane = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), this.checkerMat);
    checkerPlane.rotation.x = -Math.PI / 2;
    checkerPlane.position.y = -0.35;
    this.group.add(checkerPlane);

    // Rolling saturated 2000s grass hills
    const grassGeo = new THREE.PlaneGeometry(76, 76, 72, 72);
    grassGeo.rotateX(-Math.PI / 2);
    const posAttr = grassGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const dist = Math.hypot(x, z);
      const hill =
        Math.sin(x * 0.14) * Math.cos(z * 0.13) * 1.15 +
        Math.sin((x + z) * 0.08) * 0.55;
      const centerFlat = 1 - THREE.MathUtils.smoothstep(Math.abs(x), 3, 14) * 0.35;
      const edgeDrop = THREE.MathUtils.smoothstep(dist, 26, 38) * -2.2;
      posAttr.setY(i, hill * (1 - centerFlat * 0.45) + edgeDrop);
    }
    grassGeo.computeVertexNormals();

    const grassTex = createRetroGrassTexture();
    this.grassMat = new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.78,
      metalness: 0.04,
    });
    const hillsMesh = new THREE.Mesh(grassGeo, this.grassMat);
    this.group.add(hillsMesh);

    // Two symmetrical rows of pastel suburban 3D houses receding toward the horizon
    this.buildSuburbanRows();

    // Solitary white bed with pillow in the foreground (Secret 1)
    this.buildSolitaryBed(new THREE.Vector3(-2.35, 0.36, -3.2));

    // Minimalist white obelisk on the right elevated hill (Secret 2)
    this.buildWhiteObelisk(new THREE.Vector3(7.6, 0.45, -13.2));

    // Clusters of red spotted mushrooms with blinking procedural eyes (also Secret 2)
    this.buildEyeMushrooms();

    // Impossible staircase ascending toward nothingness
    this.buildImpossibleStaircase(new THREE.Vector3(-8.5, 0.2, -16), 0.35, 18);

    // Floating surrealist spheres
    const orbGeo = new THREE.SphereGeometry(0.6, 20, 20);
    const orbColors = ['#F7C6D9', '#7DF9FF', '#FFFCE8', '#B8B8FF'];
    for (let i = 0; i < 5; i++) {
      const orbMat = new THREE.MeshStandardMaterial({
        color: orbColors[i % orbColors.length],
        emissive: orbColors[(i + 1) % orbColors.length],
        emissiveIntensity: 0.28,
        roughness: 0.2,
        metalness: 0.25,
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(
        Math.cos(i * 1.3) * (10 + (i % 3) * 3.5),
        5.5 + (i % 3) * 1.6,
        -12 - i * 4
      );
      orb.userData = { baseY: orb.position.y, phase: i * 1.3 };
      this.floatingOrbs.push(orb);
      this.group.add(orb);
    }

    // Two interactive floating portals
    this.portals.push(
      new PortalDoor(
        'poolrooms',
        'IR A: NIVEL 37 (POOLROOMS)',
        new THREE.Vector3(-5.0, 2.2, -9.8),
        0.34
      ),
      new PortalDoor(
        'hallway',
        'IR A: EL PASILLO SIN SALIDA',
        new THREE.Vector3(5.0, 2.2, -9.8),
        -0.34
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  private buildSuburbanRows(): void {
    const pinkMat = new THREE.MeshStandardMaterial({ color: '#F7C6D9', roughness: 0.62 });
    const mintMat = new THREE.MeshStandardMaterial({ color: '#8CE0D4', roughness: 0.62 });
    const roofMat = new THREE.MeshStandardMaterial({ color: '#FFFCE8', roughness: 0.55 });
    const winMat = new THREE.MeshStandardMaterial({
      color: '#1b112c',
      emissive: '#7DF9FF',
      emissiveIntensity: 0.24,
    });

    for (let i = 0; i < 5; i++) {
      const z = -9 - i * 8.2;
      for (const side of [-1, 1]) {
        const house = new THREE.Group();
        house.position.set(side * 16.5, 0.2, z);
        house.rotation.y = side === -1 ? Math.PI * 0.45 : -Math.PI * 0.45;

        const wallMat = (i + (side > 0 ? 1 : 0)) % 2 === 0 ? pinkMat : mintMat;
        const body = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.2, 4.2), wallMat);
        body.position.y = 1.6;
        house.add(body);

        const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.9, 4), roofMat);
        roof.position.y = 4.1;
        roof.rotation.y = Math.PI / 4;
        house.add(roof);

        const door = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 0.12), winMat);
        door.position.set(0, 0.78, 2.12);
        house.add(door);

        for (const wx of [-1.25, 1.25]) {
          const win = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.75), winMat);
          win.position.set(wx, 1.9, 2.13);
          house.add(win);
        }

        this.group.add(house);
      }
    }
  }

  private buildSolitaryBed(pos: THREE.Vector3): void {
    const bedGroup = new THREE.Group();
    bedGroup.position.copy(pos);
    bedGroup.rotation.y = 0.28;

    const frameMat = new THREE.MeshStandardMaterial({
      color: '#FFFCE8',
      emissive: '#F7C6D9',
      emissiveIntensity: 0.16,
      roughness: 0.4,
    });
    const sheetMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: '#B8B8FF',
      emissiveIntensity: 0.14,
      roughness: 0.65,
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.36, 2.25), frameMat);
    base.position.y = 0.34;
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.95, 0.14), frameMat);
    headboard.position.set(0, 0.72, -1.08);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.24, 2.12), sheetMat);
    mattress.position.y = 0.6;
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.44), sheetMat);
    pillow.position.set(0, 0.78, -0.74);

    // 4 short legs
    const legGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.3, 8);
    for (const lx of [-0.62, 0.62]) {
      for (const lz of [-0.95, 0.95]) {
        const leg = new THREE.Mesh(legGeo, frameMat);
        leg.position.set(lx, 0.12, lz);
        bedGroup.add(leg);
      }
    }

    bedGroup.add(base, headboard, mattress, pillow);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.3, 2.5),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 0.65;
    hitbox.userData = {
      interactiveType: 'bed',
      label: 'CAMA SOLITARIA — CLIC PARA ACOSTARSE',
    };
    bedGroup.add(hitbox);
    this.interactiveExtras.push(hitbox);

    this.group.add(bedGroup);
  }

  private buildWhiteObelisk(pos: THREE.Vector3): void {
    const obGroup = new THREE.Group();
    obGroup.position.copy(pos);

    const mat = new THREE.MeshStandardMaterial({
      color: '#FFFCE8',
      emissive: '#B8B8FF',
      emissiveIntensity: 0.25,
      roughness: 0.22,
    });

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 6.2, 4), mat);
    shaft.rotation.y = Math.PI / 4;
    shaft.position.y = 3.1;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 4), mat);
    tip.rotation.y = Math.PI / 4;
    tip.position.y = 6.65;
    obGroup.add(shaft, tip);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 7.2, 1.6),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 3.5;
    hitbox.userData = {
      interactiveType: 'obelisk',
      label: 'OBELISCO BLANCO (INSISTIR 3 VECES)',
    };
    obGroup.add(hitbox);
    this.interactiveExtras.push(hitbox);

    this.group.add(obGroup);
  }

  private buildEyeMushrooms(): void {
    const eyeTex = createEyeIrisTexture();
    const stemMat = new THREE.MeshStandardMaterial({ color: '#FFFCE8', roughness: 0.6 });
    const capMat = new THREE.MeshStandardMaterial({
      color: '#FF3355',
      emissive: '#4d0618',
      roughness: 0.42,
    });
    const spotMat = new THREE.MeshBasicMaterial({ color: '#FFFCE8' });
    const eyeMat = new THREE.MeshStandardMaterial({
      map: eyeTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.16,
    });
    const lidMat = new THREE.MeshStandardMaterial({ color: '#c41e3a', side: THREE.DoubleSide });

    const coords: [number, number, number, number][] = [
      [5.4, 0.25, -4.6, 1.05],
      [6.5, 0.35, -5.8, 0.78],
      [8.4, 0.35, -10.8, 1.18],
      [-6.8, 0.25, -5.6, 0.92],
    ];

    coords.forEach(([x, y, z, scale]) => {
      const mGroup = new THREE.Group();
      mGroup.position.set(x, y, z);
      mGroup.scale.setScalar(scale);

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 1.5, 12), stemMat);
      stem.position.y = 0.75;
      mGroup.add(stem);

      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.88, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
        capMat
      );
      cap.position.y = 1.42;
      mGroup.add(cap);

      // White spots on mushroom cap
      const spotGeo = new THREE.SphereGeometry(0.11, 8, 8);
      for (const [sx, sy, sz] of [
        [-0.45, 1.85, 0.35],
        [0.48, 1.8, 0.32],
        [0.2, 2.15, -0.2],
        [-0.3, 2.08, -0.32],
      ]) {
        const sp = new THREE.Mesh(spotGeo, spotMat);
        sp.position.set(sx, sy, sz);
        mGroup.add(sp);
      }

      // Embedded procedural blinking eye on cap front
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), eyeMat);
      eye.position.set(0, 1.72, 0.72);
      eye.rotation.y = -Math.PI / 2;
      mGroup.add(eye);

      const lid = new THREE.Mesh(
        new THREE.SphereGeometry(0.255, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
        lidMat
      );
      lid.position.set(0, 1.72, 0.72);
      lid.rotation.x = -Math.PI * 0.5;
      mGroup.add(lid);

      this.mushroomEyes.push({
        lids: lid,
        timer: 1.5 + Math.random() * 4,
        closing: 0,
      });

      const hitbox = new THREE.Mesh(
        new THREE.SphereGeometry(1.1, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitbox.position.y = 1.45;
      hitbox.userData = {
        interactiveType: 'mushroom',
        label: 'HONGO VIGILANTE',
      };
      mGroup.add(hitbox);
      this.interactiveExtras.push(hitbox);

      this.group.add(mGroup);
    });
  }

  private buildImpossibleStaircase(origin: THREE.Vector3, rotY: number, steps: number): void {
    const stairGroup = new THREE.Group();
    stairGroup.position.copy(origin);
    stairGroup.rotation.y = rotY;

    const stepMat = new THREE.MeshStandardMaterial({
      color: '#FFFCE8',
      emissive: '#B8B8FF',
      emissiveIntensity: 0.16,
      roughness: 0.3,
    });

    for (let i = 0; i < steps; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 0.7), stepMat);
      step.position.set(0, i * 0.34, -i * 0.62);
      stairGroup.add(step);
    }
    this.group.add(stairGroup);
  }

  public enter(_visitCount: number): void {}
  public exit(): void {}

  public update(dt: number, elapsed: number, anomalyFactor: number): void {
    this.skyMat.uniforms.uTime.value = elapsed;
    this.skyMat.uniforms.uAnomaly.value = anomalyFactor;
    this.skyMat.uniforms.uSeraphSky.value = liveRefs.seraphSky;
    this.skyMat.uniforms.uLucidTint.value =
      liveRefs.lucidSkyTint === 'magenta'
        ? 1
        : liveRefs.lucidSkyTint === 'cyan'
          ? 2
          : liveRefs.lucidSkyTint === 'golden'
            ? 3
            : 0;

    this.checkerMat.uniforms.uTime.value = elapsed;
    this.checkerMat.uniforms.uAnomaly.value = anomalyFactor;

    this.rainbowMat.uniforms.uOpacity.value =
      0.52 + liveRefs.seraphSky * 0.38 - anomalyFactor * 0.22;

    this.hemiLight.intensity = 1.25 - anomalyFactor * 0.62;
    this.dirLight.intensity = 1.12 - anomalyFactor * 0.55;
    this.grassMat.color.set('#ffffff').lerp(new THREE.Color('#2d1b4e'), anomalyFactor * 0.72);

    // Blinking mushroom eyes
    for (const mEye of this.mushroomEyes) {
      mEye.timer -= dt;
      if (mEye.timer <= 0 && mEye.closing <= 0) {
        mEye.closing = 0.01;
        mEye.timer = 2.4 + Math.random() * 4.5;
      }
      if (mEye.closing > 0) {
        mEye.closing += dt * 7;
        if (mEye.closing >= Math.PI) {
          mEye.closing = 0;
          mEye.lids.rotation.x = -Math.PI * 0.5;
        } else {
          mEye.lids.rotation.x = -Math.PI * 0.5 + Math.sin(mEye.closing) * 1.45;
        }
      }
    }

    for (const orb of this.floatingOrbs) {
      orb.position.y = orb.userData.baseY + Math.sin(elapsed * 0.9 + orb.userData.phase) * 0.55;
      orb.rotation.y += dt * 0.35;
    }

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [...this.portals.map((p) => p.hitbox), ...this.interactiveExtras];
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(0.4, 2.2, -13.5),
      crtPos: new THREE.Vector3(-8.2, 2.1, -11.0),
      eyeOrbitCenter: new THREE.Vector3(0, 6.2, -14),
    };
  }

  public dispose(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
}
