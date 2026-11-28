import * as THREE from 'three';
import type { EntitySpawnAnchor } from '../engine/scenes/BaseLiminalScene';
import type { SceneId } from '../state/types';
import { CorruptCrawlerEntity } from './CorruptCrawlerEntity';
import { CRTHeadEntity } from './CRTHeadEntity';
import { HangingMawEntity } from './HangingMawEntity';
import { ObserverEntity } from './ObserverEntity';
import { SeraphEntity } from './SeraphEntity';
import { WingedEyesEntity } from './WingedEyesEntity';

export class EntityManager {
  public readonly group = new THREE.Group();
  public readonly observer = new ObserverEntity();
  public readonly crtHead = new CRTHeadEntity();
  public readonly wingedEyes = new WingedEyesEntity();
  public readonly seraph = new SeraphEntity();
  public readonly hangingMaw = new HangingMawEntity();
  public readonly corruptCrawler = new CorruptCrawlerEntity();

  constructor() {
    this.group.add(
      this.observer.group,
      this.crtHead.group,
      this.wingedEyes.group,
      this.seraph.group,
      this.hangingMaw.group,
      this.corruptCrawler.group
    );
  }

  public applyAnchors(anchors: EntitySpawnAnchor): void {
    this.observer.setAnchor(anchors.observerPos);
    this.crtHead.setAnchor(anchors.crtPos);
    this.wingedEyes.setOrbitCenter(anchors.eyeOrbitCenter);
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    const objs: THREE.Object3D[] = [
      this.observer.hitbox,
      this.crtHead.hitbox,
      ...this.wingedEyes.getInteractiveObjects(),
    ];
    if (this.hangingMaw.group.visible) objs.push(this.hangingMaw.hitbox);
    if (this.corruptCrawler.group.visible) objs.push(this.corruptCrawler.hitbox);
    return objs;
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
    if (data.interactiveType === 'hanging_maw') {
      this.hangingMaw.onClick();
      return { handled: true, shakeImpulse: 0.18 };
    }
    if (data.interactiveType === 'corrupt_crawler') {
      this.corruptCrawler.onClick();
      return { handled: true, shakeImpulse: 0.14 };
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
    cameraPos: THREE.Vector3,
    activeScene: SceneId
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

    const showMaw = activeScene === 'meatcore' || anomalyFactor > 0.65;
    const showCrawler = activeScene === 'broken_web' || anomalyFactor > 0.55;
    this.hangingMaw.update(dt, elapsed, showMaw, pointerNdcX, pointerNdcY);
    this.corruptCrawler.update(dt, elapsed, showCrawler);

    return obsResult;
  }
}
