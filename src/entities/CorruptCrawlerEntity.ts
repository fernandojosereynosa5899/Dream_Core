import * as THREE from 'three';
import { playGlitchTearSfx } from '../audio/sfx';
import { dreamStore } from '../state/dreamStore';

export class CorruptCrawlerEntity {
  public readonly group = new THREE.Group();
  public readonly hitbox: THREE.Mesh;
  private legs: THREE.Mesh[] = [];
  private headBox: THREE.Mesh;

  constructor() {
    this.group.visible = false;
    this.group.position.set(-4.2, 0.55, -7.5);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#09030f',
      emissive: '#FF003C',
      emissiveIntensity: 0.4,
      roughness: 0.5,
    });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 1.15), bodyMat);
    this.group.add(torso);

    this.headBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.58, 0.58),
      new THREE.MeshBasicMaterial({ color: '#FF003C', wireframe: true })
    );
    this.headBox.position.set(0, 0.32, 0.65);
    this.group.add(this.headBox);

    // 6 spindly legs
    const legGeo = new THREE.CylinderGeometry(0.03, 0.02, 1.15, 6);
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2) - 1;
      const leg = new THREE.Mesh(legGeo, bodyMat);
      leg.position.set(side * 0.55, -0.1, row * 0.38);
      leg.rotation.z = side * 0.72;
      this.legs.push(leg);
      this.group.add(leg);
    }

    this.hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.3, 1.6),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hitbox.userData = {
      interactiveType: 'corrupt_crawler',
      label: 'EL PARÁSITO 404',
    };
    this.group.add(this.hitbox);
  }

  public update(_dt: number, elapsed: number, shouldAppear: boolean): void {
    this.group.visible = shouldAppear;
    if (!shouldAppear) return;

    this.group.position.x = -3.8 + Math.sin(elapsed * 1.4) * 2.1;
    this.group.position.z = -7.8 + Math.cos(elapsed * 1.1) * 1.6;
    this.group.rotation.y = Math.sin(elapsed * 2.2) * 0.55;

    if (Math.sin(elapsed * 21) > 0.92) {
      this.headBox.rotation.z = (Math.random() - 0.5) * 0.5;
    }

    this.legs.forEach((leg, idx) => {
      const side = idx % 2 === 0 ? -1 : 1;
      leg.rotation.x = Math.sin(elapsed * 11 + idx * 1.2) * 0.38 * side;
    });
  }

  public onClick(): void {
    playGlitchTearSfx();
    dreamStore.recordEntityEncounter(
      'corrupt_crawler',
      'El Parásito 404 desgarró la geometría al tocarlo.',
      5
    );
  }
}
