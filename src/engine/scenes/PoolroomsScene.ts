import * as THREE from 'three';
import { createWetTileTexture } from '../proceduralTextures';
import { createPoolWaterMaterial } from '../shaders/poolWaterShader';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

export class PoolroomsScene implements LiminalScene {
  public readonly id = 'poolrooms' as const;
  public readonly group = new THREE.Group();

  private waterMat: THREE.ShaderMaterial;
  private tileMat: THREE.MeshStandardMaterial;
  private fluorescentPanels: THREE.MeshBasicMaterial[] = [];
  private pointLights: THREE.PointLight[] = [];
  private ambientLight: THREE.AmbientLight;
  private portals: PortalDoor[] = [];

  constructor() {
    this.ambientLight = new THREE.AmbientLight('#c7f9ff', 0.65);
    this.group.add(this.ambientLight);

    const tileTex = createWetTileTexture();
    tileTex.repeat.set(6, 6);

    this.tileMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.18,
      metalness: 0.12,
    });

    // Pool floor & ceiling
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), this.tileMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.75;
    this.group.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), this.tileMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 8.4;
    this.group.add(ceiling);

    // Perimeter tiled walls
    const wallGeo = new THREE.PlaneGeometry(52, 9.2);
    const backWall = new THREE.Mesh(wallGeo, this.tileMat);
    backWall.position.set(0, 3.8, -25);
    const frontWall = new THREE.Mesh(wallGeo, this.tileMat);
    frontWall.rotation.y = Math.PI;
    frontWall.position.set(0, 3.8, 25);
    const leftWall = new THREE.Mesh(wallGeo, this.tileMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-25, 3.8, 0);
    const rightWall = new THREE.Mesh(wallGeo, this.tileMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(25, 3.8, 0);
    this.group.add(backWall, frontWall, leftWall, rightWall);

    // Animated turquoise pool water shader plane
    this.waterMat = createPoolWaterMaterial();
    const waterGeo = new THREE.PlaneGeometry(50, 50, 64, 64);
    const waterMesh = new THREE.Mesh(waterGeo, this.waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = 0.08;
    this.group.add(waterMesh);

    // Tiled columns & arches grid
    const pillarGeo = new THREE.BoxGeometry(1.5, 9.2, 1.5);
    const archGeo = new THREE.BoxGeometry(6.5, 1.4, 1.3);
    const zPositions = [-4, -12, -20];
    const xPositions = [-9.5, -3.2, 3.2, 9.5];

    for (const z of zPositions) {
      for (const x of xPositions) {
        const pillar = new THREE.Mesh(pillarGeo, this.tileMat);
        pillar.position.set(x, 3.8, z);
        this.group.add(pillar);
      }
      // Connecting overhead beams/arches
      for (const archX of [-6.35, 0, 6.35]) {
        const arch = new THREE.Mesh(archGeo, this.tileMat);
        arch.position.set(archX, 7.6, z);
        this.group.add(arch);
      }
    }

    // Overhead fluorescent light panels + point lights
    const panelGeo = new THREE.PlaneGeometry(3.4, 1.1);
    const lightCoords: [number, number][] = [
      [0, -4],
      [0, -14],
      [-7, -9],
      [7, -9],
    ];
    for (const [lx, lz] of lightCoords) {
      const mat = new THREE.MeshBasicMaterial({ color: '#FFFCE8', side: THREE.DoubleSide });
      this.fluorescentPanels.push(mat);
      const panel = new THREE.Mesh(panelGeo, mat);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(lx, 8.32, lz);
      this.group.add(panel);

      const pt = new THREE.PointLight('#E8FFFF', 9.5, 22, 1.4);
      pt.position.set(lx, 7.6, lz);
      this.pointLights.push(pt);
      this.group.add(pt);
    }

    // Interactive Portal Doors
    this.portals.push(
      new PortalDoor(
        'meadow',
        'VOLVER A: LA PRADERA 1999',
        new THREE.Vector3(-6.4, 2.05, -8.0),
        0.42
      ),
      new PortalDoor(
        'hallway',
        'IR A: EL PASILLO SIN SALIDA',
        new THREE.Vector3(6.4, 2.05, -8.0),
        -0.42
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  public enter(_visitCount: number): void {}
  public exit(): void {}

  public update(_dt: number, elapsed: number, anomalyFactor: number): void {
    this.waterMat.uniforms.uTime.value = elapsed;
    this.waterMat.uniforms.uAnomaly.value = anomalyFactor;

    this.ambientLight.intensity = 0.72 - anomalyFactor * 0.48;
    this.tileMat.color.set('#ffffff').lerp(new THREE.Color('#27183d'), anomalyFactor * 0.65);

    // Subtle organic fluorescent flicker
    this.pointLights.forEach((pt, idx) => {
      const buzz = Math.sin(elapsed * (18 + idx * 5.7)) * Math.cos(elapsed * 3.1 + idx);
      const stutter = buzz > 0.78 ? 0.35 + (1 - anomalyFactor) * 0.45 : 1.0;
      const base = 9.5 - anomalyFactor * 4.5;
      pt.intensity = base * stutter;
      pt.color.set(anomalyFactor > 0.55 ? '#00F0FF' : '#FFFCE8');

      const panelMat = this.fluorescentPanels[idx];
      if (panelMat) {
        panelMat.color.set(stutter < 0.7 ? '#3d5861' : anomalyFactor > 0.55 ? '#00F0FF' : '#FFFCE8');
      }
    });

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return this.portals.map((p) => p.hitbox);
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(0, 2.3, -15.5),
      crtPos: new THREE.Vector3(-6.4, 2.0, -15.2),
      eyeOrbitCenter: new THREE.Vector3(0, 5.4, -12),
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
