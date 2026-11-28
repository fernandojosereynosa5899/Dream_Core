import * as THREE from 'three';
import type { EntitySpawnAnchor } from '../engine/scenes/BaseLiminalScene';
import { CRTHeadEntity } from './CRTHeadEntity';
import { ObserverEntity } from './ObserverEntity';
import { SeraphEntity } from './SeraphEntity';
import { WingedEyesEntity } from './WingedEyesEntity';

export class EntityManager {
  public readonly group = new THREE.Group();
  public readonly observer = new ObserverEntity();
  public readonly crtHead = new CRTHeadEntity();
  public readonly wingedEyes = new WingedEyesEntity();
  public readonly seraph = new SeraphEntity();

  constructor() {
    this.group.add(
      this.observer.group,
      this.crtHead.group,
      this.wingedEyes.group,
      this.seraph.group
    );
  }

  public applyAnchors(anchors: EntitySpawnAnchor): void {
    this.observer.setAnchor(anchors.observerPos);
    this.crtHead.setAnchor(anchors.crtPos);
    this.wingedEyes.setOrbitCenter(anchors.eyeOrbitCenter);
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [
      this.observer.hitbox,
      this.crtHead.hitbox,
      ...this.wingedEyes.getInteractiveObjects(),
    ];
  }

  public handleHit(
    hitObject: THREE.Object3D,
    anomalyFactor: number
  ): { handled: boolean; shakeImpulse: number } {
    const data = hitObject.userData;
    if (data.interactiveType === 'observer') {
      this.observer.onClick();
      return { handled: true, shakeImpulse: 0.14 };
    }
    if (data.interactiveType === 'crt_head') {
      this.crtHead.onClick();
      return { handled: true, shakeImpulse: 0.06 };
    }
    if (data.interactiveType === 'winged_eye' && typeof data.eyeIndex === 'number') {
      this.wingedEyes.dissolveEye(data.eyeIndex, anomalyFactor);
      return { handled: true, shakeImpulse: 0.04 };
    }
    return { handled: false, shakeImpulse: 0 };
  }

  public update(
    dt: number,
    elapsed: number,
    pointerNdcX: number,
    pointerNdcY: number,
    hoveredObject: THREE.Object3D | null,
    anomalyFactor: number,
    cameraPos: THREE.Vector3
  ): { proximityBoost: number; shake: number } {
    const observerHovered = hoveredObject === this.observer.hitbox;
    const obsResult = this.observer.update(
      dt,
      elapsed,
      pointerNdcX,
      pointerNdcY,
      observerHovered,
      anomalyFactor
    );

    this.crtHead.update(dt, elapsed, anomalyFactor);
    this.wingedEyes.update(dt, elapsed, cameraPos);
    this.seraph.update(dt, elapsed);

    return obsResult;
  }
}
