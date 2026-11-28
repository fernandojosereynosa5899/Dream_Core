import * as THREE from 'three';
import { playWingedEyeDissolve } from '../audio/sfx';
import { createEngravingWingTexture, createEyeIrisTexture } from '../engine/proceduralTextures';
import { dreamStore } from '../state/dreamStore';

interface WingedEyeInstance {
  group: THREE.Group;
  hitbox: THREE.Mesh;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  eyeBall: THREE.Mesh;
  orbitAngle: number;
  orbitRadius: number;
  orbitSpeed: number;
  orbitHeight: number;
  alive: boolean;
  respawnTimer: number;
}

interface ParticleBurst {
  points: THREE.Points;
  velocities: Float32Array;
  age: number;
  maxAge: number;
}

export class WingedEyesEntity {
  public readonly group = new THREE.Group();
  private eyes: WingedEyeInstance[] = [];
  private bursts: ParticleBurst[] = [];
  private orbitCenter = new THREE.Vector3(0, 5, -12);

  constructor() {
    const eyeTex = createEyeIrisTexture();
    const wingTex = createEngravingWingTexture();

    const eyeGeo = new THREE.SphereGeometry(0.42, 22, 22);
    const wingGeo = new THREE.PlaneGeometry(1.35, 0.72);
    // Offset wing geometry so pivot sits cleanly at the eyeball side
    wingGeo.translate(0.68, 0, 0);

    const wingMat = new THREE.MeshBasicMaterial({
      map: wingTex,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });

    const eyeMat = new THREE.MeshStandardMaterial({
      map: eyeTex,
      emissive: '#FFFCE8',
      emissiveIntensity: 0.24,
      roughness: 0.2,
    });

    const count = 4;
    for (let i = 0; i < count; i++) {
      const unit = new THREE.Group();
      const eyeBall = new THREE.Mesh(eyeGeo, eyeMat);
      eyeBall.rotation.y = -Math.PI / 2;
      unit.add(eyeBall);

      const leftWing = new THREE.Mesh(wingGeo, wingMat);
      leftWing.scale.x = -1;
      leftWing.position.set(-0.34, 0.05, 0);

      const rightWing = new THREE.Mesh(wingGeo, wingMat);
      rightWing.position.set(0.34, 0.05, 0);

      unit.add(leftWing, rightWing);

      const hitbox = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitbox.userData = {
        interactiveType: 'winged_eye',
        eyeIndex: i,
        label: 'OJO ALADO (CLIC PARA DISOLVER)',
      };
      unit.add(hitbox);

      this.group.add(unit);
      this.eyes.push({
        group: unit,
        hitbox,
        leftWing,
        rightWing,
        eyeBall,
        orbitAngle: (i / count) * Math.PI * 2,
        orbitRadius: 4.5 + i * 1.4,
        orbitSpeed: 0.22 + i * 0.045,
        orbitHeight: (i % 2 === 0 ? 0.8 : -0.6) + i * 0.35,
        alive: true,
        respawnTimer: 0,
      });
    }
  }

  public setOrbitCenter(center: THREE.Vector3): void {
    this.orbitCenter.copy(center);
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return this.eyes.filter((e) => e.alive).map((e) => e.hitbox);
  }

  public dissolveEye(eyeIndex: number, anomalyFactor: number): void {
    const eye = this.eyes[eyeIndex];
    if (!eye || !eye.alive) return;

    eye.alive = false;
    eye.group.visible = false;
    eye.respawnTimer = 8.5;

    this.spawnBurst(eye.group.position.clone(), anomalyFactor);
    playWingedEyeDissolve();
    dreamStore.recordEntityEncounter(
      'winged_eyes',
      'Ojo Alado disuelto en partículas luminosas (+8 Lucidez).',
      8
    );
  }

  private spawnBurst(origin: THREE.Vector3, anomalyFactor: number): void {
    const count = 90;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = origin.x;
      positions[i * 3 + 1] = origin.y;
      positions[i * 3 + 2] = origin.z;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.6 + Math.random() * 3.8;

      velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      velocities[i * 3 + 1] = Math.cos(phi) * speed + 0.8;
      velocities[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: anomalyFactor > 0.5 ? '#00F0FF' : '#FFFCE8',
      size: 0.16,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    this.group.add(points);
    this.bursts.push({ points, velocities, age: 0, maxAge: 1.5 });
  }

  public update(dt: number, elapsed: number, cameraPos: THREE.Vector3): void {
    for (const eye of this.eyes) {
      if (!eye.alive) {
        eye.respawnTimer -= dt;
        if (eye.respawnTimer <= 0) {
          eye.alive = true;
          eye.group.visible = true;
        }
        continue;
      }

      eye.orbitAngle += dt * eye.orbitSpeed;
      const x = this.orbitCenter.x + Math.cos(eye.orbitAngle) * eye.orbitRadius;
      const z = this.orbitCenter.z + Math.sin(eye.orbitAngle) * (eye.orbitRadius * 0.55);
      const y =
        this.orbitCenter.y + eye.orbitHeight + Math.sin(elapsed * 1.9 + eye.orbitAngle) * 0.55;

      eye.group.position.set(x, y, z);
      eye.group.lookAt(cameraPos);

      // Surrealist wing flapping
      const flap = Math.sin(elapsed * 5.8 + eye.orbitAngle * 2.0) * 0.52;
      eye.leftWing.rotation.y = -flap;
      eye.rightWing.rotation.y = flap;
    }

    // Update dissolving particle bursts
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const t = b.age / b.maxAge;
      if (t >= 1) {
        this.group.remove(b.points);
        b.points.geometry.dispose();
        (b.points.material as THREE.PointsMaterial).dispose();
        this.bursts.splice(i, 1);
        continue;
      }

      const posAttr = b.points.geometry.attributes.position as THREE.BufferAttribute;
      for (let p = 0; p < posAttr.count; p++) {
        posAttr.setXYZ(
          p,
          posAttr.getX(p) + b.velocities[p * 3] * dt,
          posAttr.getY(p) + b.velocities[p * 3 + 1] * dt,
          posAttr.getZ(p) + b.velocities[p * 3 + 2] * dt
        );
        b.velocities[p * 3 + 1] -= dt * 1.4;
      }
      posAttr.needsUpdate = true;
      (b.points.material as THREE.PointsMaterial).opacity = 1 - t;
    }
  }
}
