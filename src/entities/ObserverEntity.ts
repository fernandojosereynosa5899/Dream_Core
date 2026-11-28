import * as THREE from 'three';
import { playObserverTension } from '../audio/sfx';
import { createEyeIrisTexture } from '../engine/proceduralTextures';
import { dreamStore } from '../state/dreamStore';

export class ObserverEntity {
  public readonly group = new THREE.Group();
  public readonly hitbox: THREE.Mesh;

  private eyePivot = new THREE.Group();
  private pupilMesh: THREE.Mesh;
  private upperLid: THREE.Mesh;
  private lowerLid: THREE.Mesh;
  private rimMat: THREE.MeshStandardMaterial;

  private currentYaw = 0;
  private currentPitch = 0;
  private blinkTimer = 3.2;
  private blinkProgress = 0;
  private isBlinking = false;

  private hoverDuration = 0;
  private dilation = 0;
  private tensionPlayed = false;
  private basePos = new THREE.Vector3();

  constructor() {
    // Retro humanoid dark silhouette body with pastel rim fill
    this.rimMat = new THREE.MeshStandardMaterial({
      color: '#19102c',
      emissive: '#B8B8FF',
      emissiveIntensity: 0.34,
      roughness: 0.65,
    });

    const rimFillLight = new THREE.PointLight('#F7C6D9', 4.5, 5.5, 1.5);
    rimFillLight.position.set(0.8, 1.4, 1.4);
    this.group.add(rimFillLight);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 2.3, 14), this.rimMat);
    torso.position.y = -1.35;
    const shoulders = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.42, 0.56), this.rimMat);
    shoulders.position.y = -0.32;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.42, 12), this.rimMat);
    neck.position.y = 0.02;
    this.group.add(torso, shoulders, neck);

    // Giant procedural eyeball head
    this.eyePivot.position.y = 0.82;
    this.group.add(this.eyePivot);

    const eyeTex = createEyeIrisTexture();
    const eyeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 32, 32),
      new THREE.MeshStandardMaterial({
        map: eyeTex,
        roughness: 0.2,
        metalness: 0.05,
        emissive: '#ffffff',
        emissiveIntensity: 0.14,
      })
    );
    // Align canvas texture center (+Z front)
    eyeSphere.rotation.y = -Math.PI / 2;
    this.eyePivot.add(eyeSphere);

    // Dilating dark pupil overlay disc slightly in front of iris center
    this.pupilMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.115, 28),
      new THREE.MeshBasicMaterial({ color: '#030108' })
    );
    this.pupilMesh.position.z = 0.682;
    this.eyePivot.add(this.pupilMesh);

    // Procedural eyelids for organic random blinking
    const lidMat = new THREE.MeshStandardMaterial({
      color: '#1b112c',
      roughness: 0.7,
      side: THREE.DoubleSide,
    });
    this.upperLid = new THREE.Mesh(
      new THREE.SphereGeometry(0.705, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
      lidMat
    );
    this.upperLid.rotation.x = -Math.PI * 0.48;
    this.lowerLid = new THREE.Mesh(
      new THREE.SphereGeometry(0.705, 24, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      lidMat
    );
    this.lowerLid.rotation.x = Math.PI * 0.48;
    this.eyePivot.add(this.upperLid, this.lowerLid);

    // Raycast hitbox
    this.hitbox = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 14, 14),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hitbox.position.y = 0.82;
    this.hitbox.userData = { interactiveType: 'observer', label: 'EL OBSERVADOR' };
    this.group.add(this.hitbox);
  }

  public setAnchor(pos: THREE.Vector3): void {
    this.basePos.copy(pos);
    this.group.position.copy(pos);
  }

  public update(
    dt: number,
    elapsed: number,
    pointerNdcX: number,
    pointerNdcY: number,
    isHovered: boolean,
    anomalyFactor: number
  ): { proximityBoost: number; shake: number } {
    // Organic floating breath
    this.group.position.y = this.basePos.y + Math.sin(elapsed * 1.1) * 0.09;

    // Smooth organic lerp cursor tracking
    const targetYaw = THREE.MathUtils.clamp(pointerNdcX * 0.65, -0.7, 0.7);
    const targetPitch = THREE.MathUtils.clamp(-pointerNdcY * 0.45, -0.45, 0.45);
    const smooth = 1 - Math.exp(-dt * 5.2);
    this.currentYaw += (targetYaw - this.currentYaw) * smooth;
    this.currentPitch += (targetPitch - this.currentPitch) * smooth;

    this.eyePivot.rotation.y = this.currentYaw;
    this.eyePivot.rotation.x = this.currentPitch;

    // Random organic blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0 && !this.isBlinking) {
      this.isBlinking = true;
      this.blinkProgress = 0;
      this.blinkTimer = 2.6 + Math.random() * 4.5;
    }

    let lidClose = 0;
    if (this.isBlinking) {
      this.blinkProgress += dt * 7.5;
      if (this.blinkProgress >= Math.PI) {
        this.isBlinking = false;
        lidClose = 0;
      } else {
        lidClose = Math.sin(this.blinkProgress);
      }
    }
    this.upperLid.rotation.x = -Math.PI * 0.48 + lidClose * 0.78;
    this.lowerLid.rotation.x = Math.PI * 0.48 - lidClose * 0.78;

    // Sustained gaze dilation & screen shake
    if (isHovered) {
      this.hoverDuration += dt;
    } else {
      this.hoverDuration = Math.max(0, this.hoverDuration - dt * 1.8);
      if (this.hoverDuration < 0.2) this.tensionPlayed = false;
    }

    const targetDilation = THREE.MathUtils.clamp((this.hoverDuration - 1.1) / 1.4, 0, 1);
    this.dilation += (targetDilation - this.dilation) * (1 - Math.exp(-dt * 4));

    const pupilScale = 1 + this.dilation * 1.55 + Math.sin(elapsed * 14) * this.dilation * 0.12;
    this.pupilMesh.scale.setScalar(pupilScale);

    if (this.dilation > 0.55 && !this.tensionPlayed) {
      this.tensionPlayed = true;
      playObserverTension();
      dreamStore.recordEntityEncounter(
        'observer',
        'El Observador dilató su pupila al sostenerle la mirada.',
        4
      );
    }

    this.rimMat.emissive.set(anomalyFactor > 0.5 || this.dilation > 0.3 ? '#FF003C' : '#B8B8FF');
    this.rimMat.emissiveIntensity = 0.34 + this.dilation * 0.9;

    const shake = this.dilation > 0.35 ? (this.dilation - 0.35) * 0.14 : 0;
    const proximityBoost = isHovered ? 0.32 + this.dilation * 0.55 : 0;
    return { proximityBoost, shake };
  }

  public onClick(): void {
    this.hoverDuration = 2.6;
    playObserverTension();
    dreamStore.recordEntityEncounter(
      'observer',
      'Contacto directo con El Observador. Señal ocular registrada.',
      5
    );
  }
}
