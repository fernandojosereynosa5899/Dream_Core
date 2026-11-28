import * as THREE from 'three';
import { createArcadeCarpetTexture, createArcadeMuralTexture } from '../proceduralTextures';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

export class ArcadeUVScene implements LiminalScene {
  public readonly id = 'arcade' as const;
  public readonly group = new THREE.Group();

  private discoLights: THREE.PointLight[] = [];
  private discoBall: THREE.Mesh;
  private prismaticSpots: THREE.Mesh[] = [];
  private glitchCd: THREE.Mesh;
  private portals: PortalDoor[] = [];

  constructor() {
    // Low UV blacklight ambient
    const ambient = new THREE.AmbientLight('#2c1054', 0.85);
    this.group.add(ambient);

    // 90s blacklight arcade/bowling carpet floor (matte black + glowing neon squiggles)
    const carpetTex = createArcadeCarpetTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: carpetTex,
      emissiveMap: carpetTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.78,
      roughness: 0.9,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.3;
    this.group.add(floor);

    // Ceiling
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 44),
      new THREE.MeshStandardMaterial({ color: '#05020a', roughness: 0.95 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 8.2;
    this.group.add(ceiling);

    // Perimeter UV mural walls (dark green hills + glowing neon shooting stars)
    const muralTex = createArcadeMuralTexture();
    const wallMat = new THREE.MeshStandardMaterial({
      map: muralTex,
      emissiveMap: muralTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.65,
      roughness: 0.65,
    });
    const wallGeo = new THREE.PlaneGeometry(44, 8.6);
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 3.9, -21);
    const frontWall = new THREE.Mesh(wallGeo, wallMat);
    frontWall.rotation.y = Math.PI;
    frontWall.position.set(0, 3.9, 21);
    const leftWall = new THREE.Mesh(wallGeo, wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-21, 3.9, 0);
    const rightWall = new THREE.Mesh(wallGeo, wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(21, 3.9, 0);
    this.group.add(backWall, frontWall, leftWall, rightWall);

    // Cylindrical columns bathed in prismatic disco reflections
    const colGeo = new THREE.CylinderGeometry(0.85, 0.85, 8.6, 20);
    const colMat = new THREE.MeshStandardMaterial({
      color: '#190f2e',
      roughness: 0.28,
      metalness: 0.45,
    });
    const spotColors = ['#ff2df0', '#00f0ff', '#39ff14', '#ffe600'];

    const colCoords: [number, number][] = [
      [-6.5, -5.5],
      [6.5, -5.5],
      [-6.5, -13.5],
      [6.5, -13.5],
    ];
    colCoords.forEach(([cx, cz], idx) => {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(cx, 3.9, cz);
      this.group.add(col);

      // Animated prismatic light-ring reflections wrapping the column
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.06, 8, 28),
        new THREE.MeshBasicMaterial({
          color: spotColors[idx % spotColors.length],
          transparent: true,
          opacity: 0.8,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(cx, 2.5 + idx * 0.7, cz);
      ring.userData = { baseY: ring.position.y, phase: idx * 1.4 };
      this.prismaticSpots.push(ring);
      this.group.add(ring);
    });

    // Overhead faceted disco ball + 3 orbiting colored point lights
    this.discoBall = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      new THREE.MeshStandardMaterial({
        color: '#E8F1F2',
        emissive: '#7DF9FF',
        emissiveIntensity: 0.35,
        metalness: 0.95,
        roughness: 0.12,
        flatShading: true,
      })
    );
    this.discoBall.position.set(0, 6.8, -9.5);
    this.group.add(this.discoBall);

    const discoPalette = ['#ff2df0', '#00f0ff', '#39ff14'];
    for (let i = 0; i < 3; i++) {
      const pt = new THREE.PointLight(discoPalette[i], 22, 24, 1.4);
      pt.position.set(Math.cos(i * 2.1) * 5, 5.5, -9.5 + Math.sin(i * 2.1) * 5);
      this.discoLights.push(pt);
      this.group.add(pt);
    }

    // Hidden iridescent CD / Glitch artifact (triggers Secret 5: Webcore 98)
    this.glitchCd = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.16, 12, 28),
      new THREE.MeshStandardMaterial({
        color: '#00F0FF',
        emissive: '#ff2df0',
        emissiveIntensity: 0.65,
        metalness: 0.9,
        roughness: 0.1,
      })
    );
    this.glitchCd.position.set(-4.2, 1.9, -4.6);
    this.glitchCd.userData = {
      interactiveType: 'glitch_cd',
      label: 'CD IRIDISCENTE // EJECUTAR 0314',
    };
    this.group.add(this.glitchCd);

    // Return portals
    this.portals.push(
      new PortalDoor(
        'meadow',
        'VOLVER A: LA PRADERA 1999',
        new THREE.Vector3(-4.6, 2.0, -16.5),
        0.24
      ),
      new PortalDoor(
        'poolrooms',
        'IR A: NIVEL 37 (POOLROOMS)',
        new THREE.Vector3(4.6, 2.0, -16.5),
        -0.24
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  public enter(_visitCount: number): void {}
  public exit(): void {}

  public update(dt: number, elapsed: number, anomalyFactor: number): void {
    this.discoBall.rotation.y += dt * 0.65;
    this.discoBall.rotation.x = Math.sin(elapsed * 0.5) * 0.12;

    this.discoLights.forEach((pt, idx) => {
      const a = elapsed * (0.9 + idx * 0.25) + idx * 2.09;
      pt.position.set(Math.cos(a) * 6.5, 5.2 + Math.sin(elapsed * 1.4 + idx) * 1.1, -9.5 + Math.sin(a) * 6.5);
    });

    this.prismaticSpots.forEach((ring) => {
      ring.position.y = ring.userData.baseY + Math.sin(elapsed * 1.8 + ring.userData.phase) * 1.4;
      ring.rotation.z += dt * 1.2;
    });

    this.glitchCd.rotation.y += dt * 1.6;
    this.glitchCd.rotation.x = Math.sin(elapsed * 2.1) * 0.4;
    this.glitchCd.position.y = 1.9 + Math.sin(elapsed * 2.4) * 0.18;

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [...this.portals.map((p) => p.hitbox), this.glitchCd];
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(0, 2.1, -13.5),
      crtPos: new THREE.Vector3(4.4, 2.0, -8.8),
      eyeOrbitCenter: new THREE.Vector3(0, 5.2, -11.5),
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
