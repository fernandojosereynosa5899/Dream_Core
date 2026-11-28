import * as THREE from 'three';
import { playHeartbeatThump } from '../audio/sfx';
import { createEyeIrisTexture } from '../engine/proceduralTextures';
import { dreamStore } from '../state/dreamStore';

export class HangingMawEntity {
  public readonly group = new THREE.Group();
  public readonly hitbox: THREE.Mesh;
  private innerEyes: THREE.Mesh[] = [];
  private mawRing: THREE.Mesh;

  constructor() {
    this.group.visible = false;
    this.group.position.set(0, 4.6, -11.5);

    const fleshMat = new THREE.MeshStandardMaterial({
      color: '#520614',
      emissive: '#38020b',
      roughness: 0.38,
    });

    // Fleshy outer ring
    this.mawRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.42, 14, 28), fleshMat);
    this.group.add(this.mawRing);

    // Dark throat void
    const throat = new THREE.Mesh(
      new THREE.CircleGeometry(1.25, 24),
      new THREE.MeshBasicMaterial({ color: '#040002' })
    );
    throat.position.z = -0.1;
    this.group.add(throat);

    // 14 jagged bone teeth lining the maw
    const toothMat = new THREE.MeshStandardMaterial({ color: '#e8e0d5', roughness: 0.45 });
    const toothGeo = new THREE.ConeGeometry(0.14, 0.56, 6);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const tooth = new THREE.Mesh(toothGeo, toothMat);
      tooth.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0.14);
      tooth.rotation.z = a + Math.PI / 2;
      this.group.add(tooth);
    }

    // 4 bloodshot staring eyeballs inside the dark throat
    const eyeTex = createEyeIrisTexture();
    const eyeMat = new THREE.MeshStandardMaterial({
      map: eyeTex,
      emissive: '#ff003c',
      emissiveIntensity: 0.24,
    });
    const eyeOffsets: [number, number][] = [
      [-0.45, 0.35],
      [0.45, 0.35],
      [-0.3, -0.35],
      [0.32, -0.32],
    ];
    for (const [ex, ey] of eyeOffsets) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), eyeMat);
      eye.position.set(ex, ey, 0.04);
      eye.rotation.y = -Math.PI / 2;
      this.innerEyes.push(eye);
      this.group.add(eye);
    }

    this.hitbox = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hitbox.userData = {
      interactiveType: 'hanging_maw',
      label: 'LA FAUCES COLGANTE',
    };
    this.group.add(this.hitbox);
  }

  public update(
    _dt: number,
    elapsed: number,
    shouldAppear: boolean,
    pointerNdcX: number,
    pointerNdcY: number
  ): void {
    this.group.visible = shouldAppear;
    if (!shouldAppear) return;

    this.group.position.y = 4.6 + Math.sin(elapsed * 1.7) * 0.24;
    this.group.position.z = -11.5 + Math.sin(elapsed * 0.9) * 0.45;
    const pulse = 1 + Math.sin(elapsed * 3.4) * 0.08;
    this.mawRing.scale.setScalar(pulse);

    for (const eye of this.innerEyes) {
      eye.rotation.y = -Math.PI / 2 + pointerNdcX * 0.45;
      eye.rotation.x = -pointerNdcY * 0.35;
    }
  }

  public onClick(): void {
    playHeartbeatThump();
    dreamStore.recordEntityEncounter(
      'hanging_maw',
      'La Fauce Colgante palpitó al sentir tu pulso.',
      6
    );
  }
}
