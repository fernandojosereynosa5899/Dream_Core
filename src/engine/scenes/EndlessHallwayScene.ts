import * as THREE from 'three';
import { liveRefs } from '../../state/dreamStore';
import {
  createDoorPlaqueTexture,
  createEyeIrisTexture,
  createPeelingPinkWallTexture,
} from '../proceduralTextures';
import { createWetFloorMaterial } from '../shaders/wetFloorShader';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

const BASE_DOOR_NUMBERS = ['014', '037', '314', '199', '???', '000', '404', '099'];

interface WallEyeUnit {
  eyeBall: THREE.Mesh;
  upperLid: THREE.Mesh;
  lowerLid: THREE.Mesh;
  blinkTimer: number;
  blinkPhase: number;
  baseYaw: number;
}

export class EndlessHallwayScene implements LiminalScene {
  public readonly id = 'hallway' as const;
  public readonly group = new THREE.Group();

  private wetFloorMat: THREE.ShaderMaterial;
  private wallMat: THREE.MeshStandardMaterial;
  private ceilingMat: THREE.MeshStandardMaterial;
  private starPoints: THREE.Points;
  private doorPlaques: THREE.MeshBasicMaterial[] = [];
  private corridorLights: THREE.PointLight[] = [];
  private stripMats: THREE.MeshBasicMaterial[] = [];
  private portals: PortalDoor[] = [];
  private wallEyes: WallEyeUnit[] = [];
  private ajarEyeHitbox!: THREE.Mesh;
  private ambientLight: THREE.AmbientLight;

  constructor() {
    this.ambientLight = new THREE.AmbientLight('#f7c6d9', 0.95);
    this.group.add(this.ambientLight);

    // Highly reflective wet floor shader
    this.wetFloorMat = createWetFloorMaterial();
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 68), this.wetFloorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.4, -22);
    this.group.add(floor);

    // Peeling pale-pink corridor walls
    const wallTex = createPeelingPinkWallTexture();
    this.wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.72,
      metalness: 0.05,
    });
    this.ceilingMat = new THREE.MeshStandardMaterial({
      color: '#4a3548',
      roughness: 0.8,
    });

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 68), this.ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 5.2, -22);
    this.group.add(ceiling);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(68, 5.6), this.wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-4.2, 2.4, -22);
    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(68, 5.6), this.wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(4.2, 2.4, -22);
    this.group.add(leftWall, rightWall);

    // Embedded dozens of realistic procedural eyeballs across both walls
    this.buildWallEyes();

    // Starry void backdrop + corridor windows
    const starCount = 700;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 48;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 24 + 3;
      starPos[i * 3 + 2] = -Math.random() * 56 + 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: '#00F0FF', size: 0.14, transparent: true, opacity: 0.85 })
    );
    this.group.add(this.starPoints);

    // Side windows into starry void
    const voidWindowMat = new THREE.MeshBasicMaterial({ color: '#060312' });
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#1e132d',
      emissive: '#7DF9FF',
      emissiveIntensity: 0.25,
    });
    for (const z of [-13, -24]) {
      for (const side of [-1, 1]) {
        const winGroup = new THREE.Group();
        winGroup.position.set(side * 4.14, 2.75, z);
        winGroup.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.0), voidWindowMat);
        const border = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.2, 0.08), frameMat);
        border.position.z = -0.05;
        winGroup.add(border, pane);
        const miniStars = new THREE.Points(
          this.createWindowStars(),
          new THREE.PointsMaterial({ color: '#E8F1F2', size: 0.08 })
        );
        miniStars.position.z = 0.02;
        winGroup.add(miniStars);
        this.group.add(winGroup);
      }
    }

    // Ajar secret door on the left wall with giant peeking eye (Secret 4)
    this.buildAjarDoor(new THREE.Vector3(-4.06, 1.45, -7.2));

    // 8 numbered doors along left and right corridor walls (order mutates on re-entry)
    const doorWoodMat = new THREE.MeshStandardMaterial({
      color: '#251738',
      roughness: 0.45,
      metalness: 0.15,
    });
    const doorZ = [-3.2, -10.8, -19.5, -28.5];
    for (let i = 0; i < 4; i++) {
      for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const side = sideIdx === 0 ? -1 : 1;
        const doorIndex = i * 2 + sideIdx;
        const doorGroup = new THREE.Group();
        doorGroup.position.set(side * 4.08, 1.45, doorZ[i] - sideIdx * 2.1);
        doorGroup.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;

        const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.6, 0.14), doorWoodMat);
        doorGroup.add(body);

        const plaqueMat = new THREE.MeshBasicMaterial({
          map: createDoorPlaqueTexture(BASE_DOOR_NUMBERS[doorIndex]),
        });
        this.doorPlaques.push(plaqueMat);
        const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.48), plaqueMat);
        plaque.position.set(0, 0.85, 0.09);
        doorGroup.add(plaque);

        this.group.add(doorGroup);
      }
    }

    // Office ceiling fluorescent strips
    for (const lz of [-2, -12, -22, -32]) {
      const sMat = new THREE.MeshBasicMaterial({ color: '#FFFCE8', side: THREE.DoubleSide });
      this.stripMats.push(sMat);
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), sMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(0, 5.14, lz);
      this.group.add(strip);

      const pt = new THREE.PointLight('#FFE8F0', 18, 25, 1.3);
      pt.position.set(0, 4.7, lz);
      this.corridorLights.push(pt);
      this.group.add(pt);
    }

    // Interactive Portal Doors
    this.portals.push(
      new PortalDoor(
        'meadow',
        'VOLVER A: LA PRADERA 1999',
        new THREE.Vector3(-2.1, 1.75, -14.5),
        0.2
      ),
      new PortalDoor(
        'poolrooms',
        'IR A: NIVEL 37 (POOLROOMS)',
        new THREE.Vector3(2.1, 1.75, -16.5),
        -0.2
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  private buildWallEyes(): void {
    const eyeTex = createEyeIrisTexture();
    const eyeMat = new THREE.MeshStandardMaterial({
      map: eyeTex,
      emissive: '#FFFCE8',
      emissiveIntensity: 0.15,
      roughness: 0.22,
    });
    const lidMat = new THREE.MeshStandardMaterial({
      color: '#c88fa5',
      roughness: 0.7,
      side: THREE.DoubleSide,
    });

    const eyeGeo = new THREE.SphereGeometry(1, 16, 14);
    const upperGeo = new THREE.SphereGeometry(1.04, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const lowerGeo = new THREE.SphereGeometry(
      1.04,
      14,
      10,
      0,
      Math.PI * 2,
      Math.PI * 0.5,
      Math.PI * 0.5
    );

    // 26 procedural eyes embedded across left and right walls at varying scales
    for (let i = 0; i < 26; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -1.5 - (i * 1.18);
      const y = 0.8 + ((i * 1.37) % 3.4);
      const scale = 0.18 + ((i * 7) % 5) * 0.065;

      const holder = new THREE.Group();
      holder.position.set(side * 4.12, y, z);
      const baseYaw = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      holder.rotation.y = baseYaw;
      holder.scale.setScalar(scale);

      const eyeBall = new THREE.Mesh(eyeGeo, eyeMat);
      eyeBall.rotation.y = -Math.PI / 2;
      holder.add(eyeBall);

      const upperLid = new THREE.Mesh(upperGeo, lidMat);
      upperLid.rotation.x = -Math.PI * 0.48;
      const lowerLid = new THREE.Mesh(lowerGeo, lidMat);
      lowerLid.rotation.x = Math.PI * 0.48;
      holder.add(upperLid, lowerLid);

      this.group.add(holder);
      this.wallEyes.push({
        eyeBall,
        upperLid,
        lowerLid,
        blinkTimer: Math.random() * 5.0,
        blinkPhase: 0,
        baseYaw,
      });
    }
  }

  private buildAjarDoor(pos: THREE.Vector3): void {
    const group = new THREE.Group();
    group.position.copy(pos);
    group.rotation.y = Math.PI / 2;

    // Dark doorway void behind ajar leaf
    const voidRecess = new THREE.Mesh(
      new THREE.PlaneGeometry(1.72, 3.55),
      new THREE.MeshBasicMaterial({ color: '#030107' })
    );
    voidRecess.position.z = 0.02;
    group.add(voidRecess);

    // Swung-open door leaf leaving a narrow vertical gap
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 3.55, 0.12),
      new THREE.MeshStandardMaterial({ color: '#1b1029', roughness: 0.5 })
    );
    leaf.position.set(-0.32, 0, 0.48);
    leaf.rotation.y = -0.58;
    group.add(leaf);

    // Giant eye peeking from inside the dark gap
    const eyeTex = createEyeIrisTexture();
    const giantEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 22, 22),
      new THREE.MeshStandardMaterial({
        map: eyeTex,
        emissive: '#00F0FF',
        emissiveIntensity: 0.25,
      })
    );
    giantEye.position.set(0.44, 0.25, 0.08);
    giantEye.rotation.y = -Math.PI / 2;
    group.add(giantEye);

    this.ajarEyeHitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 2.2, 0.9),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.ajarEyeHitbox.position.set(0.44, 0.25, 0.28);
    this.ajarEyeHitbox.userData = {
      interactiveType: 'ajar_door',
      label: 'NO MIRES ADENTRO (CLIC EN EL OJO)',
    };
    group.add(this.ajarEyeHitbox);

    this.group.add(group);
  }

  private createWindowStars(): THREE.BufferGeometry {
    const arr = new Float32Array(36 * 3);
    for (let i = 0; i < 36; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 2.2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 1.7;
      arr[i * 3 + 2] = 0;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }

  public enter(visitCount: number): void {
    const rotated = [...BASE_DOOR_NUMBERS];
    const shift = Math.max(0, visitCount - 1);
    for (let i = 0; i < shift; i++) {
      const first = rotated.shift();
      if (first) rotated.push(first);
    }
    if (visitCount > 1) {
      const temp = rotated[1];
      rotated[1] = rotated[4];
      rotated[4] = temp;
    }

    this.doorPlaques.forEach((mat, idx) => {
      const prevMap = mat.map;
      mat.map = createDoorPlaqueTexture(rotated[idx % rotated.length]);
      mat.needsUpdate = true;
      prevMap?.dispose();
    });
  }

  public exit(): void {}

  public update(dt: number, elapsed: number, anomalyFactor: number): void {
    const blackout = liveRefs.hallwayBlackout > 0.05 ? 1 : 0;

    this.starPoints.rotation.z += dt * 0.015;
    this.wetFloorMat.uniforms.uTime.value = elapsed;
    this.wetFloorMat.uniforms.uAnomaly.value = anomalyFactor;
    this.wetFloorMat.uniforms.uBlackout.value = blackout;

    this.ambientLight.intensity = blackout ? 0.05 : 0.95 - anomalyFactor * 0.45;
    this.wallMat.color.set('#ffffff').lerp(new THREE.Color('#6a4060'), anomalyFactor * 0.55);

    this.corridorLights.forEach((pt, idx) => {
      const pulse = Math.sin(elapsed * (3.5 + idx) + idx * 1.4);
      const flicker = pulse > 0.86 ? 0.45 : 1.0;
      pt.intensity = blackout ? 0 : (18 - anomalyFactor * 6) * flicker;
      pt.color.set(anomalyFactor > 0.5 ? '#FF003C' : '#FFE8F0');
      if (this.stripMats[idx]) {
        this.stripMats[idx].color.set(
          blackout ? '#090617' : flicker < 0.7 ? '#755c6e' : '#FFFCE8'
        );
      }
    });

    // Wall eyes blink asynchronously & track pointer; during Secret 4 blackout ALL snap shut
    for (const we of this.wallEyes) {
      we.eyeBall.rotation.y = -Math.PI / 2 + liveRefs.pointerNdcX * 0.35;
      we.eyeBall.rotation.x = -liveRefs.pointerNdcY * 0.25;

      let lidClose = 0;
      if (blackout) {
        lidClose = 1;
      } else {
        we.blinkTimer -= dt;
        if (we.blinkTimer <= 0 && we.blinkPhase <= 0) {
          we.blinkPhase = 0.01;
          we.blinkTimer = 2.2 + Math.random() * 5.2;
        }
        if (we.blinkPhase > 0) {
          we.blinkPhase += dt * 8.0;
          if (we.blinkPhase >= Math.PI) {
            we.blinkPhase = 0;
          } else {
            lidClose = Math.sin(we.blinkPhase);
          }
        }
      }

      we.upperLid.rotation.x = -Math.PI * 0.48 + lidClose * 0.82;
      we.lowerLid.rotation.x = Math.PI * 0.48 - lidClose * 0.82;
    }

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [...this.portals.map((p) => p.hitbox), this.ajarEyeHitbox];
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(0, 1.9, -22.5),
      crtPos: new THREE.Vector3(2.3, 1.75, -9.2),
      eyeOrbitCenter: new THREE.Vector3(0, 3.6, -16),
    };
  }

  public dispose(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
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
