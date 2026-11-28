import * as THREE from 'three';
import { liveRefs } from '../../state/dreamStore';
import { createEyeIrisTexture } from '../proceduralTextures';
import { createMeatWallMaterial } from '../shaders/meatWallShader';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

export class MeatcoreScene implements LiminalScene {
  public readonly id = 'meatcore' as const;
  public readonly group = new THREE.Group();

  private meatMat: THREE.ShaderMaterial;
  private heartMesh: THREE.Mesh;
  private meatOrbs: THREE.Mesh[] = [];
  private portals: PortalDoor[] = [];
  private pulseLight: THREE.PointLight;

  constructor() {
    const ambient = new THREE.AmbientLight('#5e0f1e', 0.85);
    this.group.add(ambient);

    this.pulseLight = new THREE.PointLight('#ff1a40', 18, 28, 1.3);
    this.pulseLight.position.set(0, 4.5, -9);
    this.group.add(this.pulseLight);

    // Pulsating organic flesh walls & ceiling
    this.meatMat = createMeatWallMaterial();

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(54, 8, 32, 12), this.meatMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-6.8, 3.4, -18);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(54, 8, 32, 12), this.meatMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(6.8, 3.4, -18);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14, 54, 16, 32), this.meatMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 7.2, -18);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8, 16, 12), this.meatMat);
    backWall.position.set(0, 3.4, -34);

    // Wet dark crimson floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 54),
      new THREE.MeshStandardMaterial({
        color: '#1b0308',
        roughness: 0.16,
        metalness: 0.35,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.4, -18);

    this.group.add(leftWall, rightWall, ceiling, backWall, floor);

    // Curved bone/ribcage arches along the visceral corridor
    const boneMat = new THREE.MeshStandardMaterial({
      color: '#e5dcd5',
      roughness: 0.55,
      emissive: '#330812',
      emissiveIntensity: 0.2,
    });
    for (const z of [-4, -11, -18, -25]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.32, 10, 24, Math.PI), boneMat);
      arch.position.set(0, 0.8, z);
      this.group.add(arch);
    }

    // Pulsing fleshy spheres with embedded eyes
    const eyeTex = createEyeIrisTexture();
    const eyeMat = new THREE.MeshStandardMaterial({ map: eyeTex, emissive: '#ff4d6d', emissiveIntensity: 0.16 });
    const orbCoords: [number, number, number][] = [
      [-4.2, 4.2, -7.5],
      [4.2, 3.8, -12.5],
      [-4.4, 2.8, -19.0],
    ];
    orbCoords.forEach(([x, y, z], idx) => {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 20), this.meatMat);
      orb.position.set(x, y, z);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), eyeMat);
      eye.position.set(x < 0 ? 0.65 : -0.65, 0, 0.45);
      eye.rotation.y = -Math.PI / 2;
      orb.add(eye);
      orb.userData = { baseY: y, phase: idx * 1.6 };
      this.meatOrbs.push(orb);
      this.group.add(orb);
    });

    // Central Pulsating Heart Altar (Secret 8)
    this.heartMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.92, 2),
      new THREE.MeshStandardMaterial({
        color: '#9e0b22',
        emissive: '#ff003c',
        emissiveIntensity: 0.48,
        roughness: 0.25,
      })
    );
    this.heartMesh.position.set(0, 1.55, -7.8);
    this.heartMesh.userData = {
      interactiveType: 'meat_heart',
      label: 'LATIDO DEL ABISMO — TOCAR EL CORAZÓN',
    };
    this.group.add(this.heartMesh);

    // Portals back to Broken Web & Hallway
    this.portals.push(
      new PortalDoor(
        'broken_web',
        'VOLVER A: 404 PÁGINA ROTA',
        new THREE.Vector3(-3.8, 1.9, -15.5),
        0.2
      ),
      new PortalDoor(
        'hallway',
        'IR A: EL PASILLO DE OJOS',
        new THREE.Vector3(3.8, 1.9, -15.5),
        -0.2
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  public enter(_visitCount: number): void {}
  public exit(): void {}

  public update(_dt: number, elapsed: number, anomalyFactor: number): void {
    const hb = liveRefs.heartbeatBoost;
    this.meatMat.uniforms.uTime.value = elapsed;
    this.meatMat.uniforms.uHeartbeat.value = hb;
    this.meatMat.uniforms.uAnomaly.value = anomalyFactor;

    const beat = 0.5 + 0.5 * Math.sin(elapsed * (3.2 + hb * 5.0));
    this.pulseLight.intensity = 14 + beat * (10 + hb * 16);

    const heartScale = 1.0 + beat * (0.14 + hb * 0.16);
    this.heartMesh.scale.set(heartScale, heartScale * 1.15, heartScale);
    this.heartMesh.rotation.y = elapsed * 0.4;

    this.meatOrbs.forEach((orb) => {
      orb.position.y = orb.userData.baseY + Math.sin(elapsed * 1.6 + orb.userData.phase) * 0.3;
    });

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [...this.portals.map((p) => p.hitbox), this.heartMesh];
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(0, 2.2, -21.0),
      crtPos: new THREE.Vector3(3.8, 1.9, -10.5),
      eyeOrbitCenter: new THREE.Vector3(0, 5.1, -13.0),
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
