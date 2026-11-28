import * as THREE from 'three';
import { audioEngine } from '../audio/AudioEngine';
import {
  playCassetteClick,
  playFootstep,
  playGlitchTearSfx,
  playHeartbeatThump,
  playPortalTransition,
  playPowerCutThud,
  playSeraphChoir,
  playSyntheticWhisper,
  playWin98Chime,
} from '../audio/sfx';
import { EntityManager } from '../entities/EntityManager';
import { dreamStore, liveRefs } from '../state/dreamStore';
import { lerpHex } from '../state/themeTokens';
import type { SceneId } from '../state/types';
import { VHSPostPipeline } from './postprocessing/VHSPostPipeline';
import { ArcadeUVScene } from './scenes/ArcadeUVScene';
import type { LiminalScene, PortalDoor } from './scenes/BaseLiminalScene';
import { BrokenWebScene } from './scenes/BrokenWebScene';
import { EndlessHallwayScene } from './scenes/EndlessHallwayScene';
import { Meadow1999Scene } from './scenes/Meadow1999Scene';
import { MeatcoreScene } from './scenes/MeatcoreScene';
import { PoolroomsScene } from './scenes/PoolroomsScene';

export class DreamEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pipeline: VHSPostPipeline;
  private scenes: Record<SceneId, LiminalScene>;
  private activeSceneId: SceneId = 'meadow';
  private entityManager: EntityManager;

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2(0, 0);
  private hoveredObject: THREE.Object3D | null = null;
  private hoveredPortal: PortalDoor | null = null;

  // Drag/Look vs short click (< 6px) tracking
  private isPointerDown = false;
  private downX = 0;
  private downY = 0;
  private lastX = 0;
  private lastY = 0;
  private targetYaw = 0;
  private targetPitch = 0.04;
  private currentYaw = 0;
  private currentPitch = 0.04;

  // First-person walking & head-bob
  private playerPos = new THREE.Vector3(0, 2.2, 3.6);
  private keysPressed = new Set<string>();
  private walkPhase = 0;
  private stepCooldown = 0;

  // Secret counters
  private obeliskClicks = 0;
  private seraphSummonedRef = false;
  private bedSleeping = false;
  private bedSleepTimer = 0;

  private clock = new THREE.Clock();
  private rafId = 0;
  private disposed = false;

  constructor(container: HTMLElement) {
    this.container = container;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#B8B8FF', 0.013);

    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 220);
    this.camera.position.set(0, 2.2, 3.6);

    this.pipeline = new VHSPostPipeline(this.renderer, this.scene, this.camera, width, height);

    this.scenes = {
      meadow: new Meadow1999Scene(),
      poolrooms: new PoolroomsScene(),
      hallway: new EndlessHallwayScene(),
      arcade: new ArcadeUVScene(),
      broken_web: new BrokenWebScene(),
      meatcore: new MeatcoreScene(),
    };

    this.entityManager = new EntityManager();
    this.scene.add(this.entityManager.group);

    this.activateScene(dreamStore.getState().currentScene, true);
    this.bindEvents();
    this.loop();
  }

  private activateScene(id: SceneId, initial = false): void {
    const prev = this.scenes[this.activeSceneId];
    if (!initial && prev) {
      prev.exit();
      this.scene.remove(prev.group);
    }

    this.activeSceneId = id;
    const next = this.scenes[id];
    const visit =
      id === 'hallway'
        ? dreamStore.getState().hallwayVisitCount
        : dreamStore.getState().visitCount;

    next.enter(visit);
    this.scene.add(next.group);
    this.entityManager.applyAnchors(next.getSpawnAnchors());

    this.playerPos.set(0, 2.2, 3.6);
    this.targetYaw = 0;
    this.targetPitch = 0.03;
  }

  public syncScene(id: SceneId): void {
    if (id !== this.activeSceneId) {
      this.activateScene(id);
    }
  }

  public triggerBedSleepSequence(): void {
    if (this.bedSleeping) return;
    this.bedSleeping = true;
    this.bedSleepTimer = 0;
    dreamStore.setBedPromptOpen(false);
    audioEngine.setSlowedReverb(0.95);
    dreamStore.pushLog('Te acostaste en la cama solitaria de 1999...');
  }

  public summonSeraphNow(): void {
    if (!this.seraphSummonedRef) {
      this.seraphSummonedRef = true;
    }
    this.entityManager.seraph.summon();
    playSeraphChoir();
    dreamStore.summonSeraph();
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.isPointerDown = true;
    this.downX = e.clientX;
    this.downY = e.clientY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    liveRefs.pointerNdcX = this.pointerNdc.x;
    liveRefs.pointerNdcY = this.pointerNdc.y;

    if (this.isPointerDown) {
      const threshold = e.pointerType === 'touch' ? 12 : 6;
      const sensX = e.pointerType === 'touch' ? 0.0046 : 0.0032;
      const sensY = e.pointerType === 'touch' ? 0.0038 : 0.0026;
      const distFromDown = Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
      if (distFromDown >= threshold) {
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.targetYaw = THREE.MathUtils.clamp(this.targetYaw + dx * sensX, -1.35, 1.35);
        this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dy * sensY, -0.55, 0.65);
      }
    }
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (!this.isPointerDown) return;
    this.isPointerDown = false;

    const tapThreshold = e.pointerType === 'touch' ? 14 : 6;
    const moved = Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
    if (moved < tapThreshold) {
      this.performClickRaycast();
    }
  };

  private onResize = (): void => {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.pipeline.setSize(width, height);
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    this.keysPressed.add(e.code);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keysPressed.delete(e.code);
  };

  private bindEvents(): void {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  private performClickRaycast(): void {
    const currentScene = this.scenes[this.activeSceneId];
    const targets = [
      ...currentScene.getInteractiveObjects(),
      ...this.entityManager.getInteractiveObjects(),
    ];
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(targets, false);
    if (hits.length === 0) return;

    const hitObj = hits[0].object;
    const type = hitObj.userData.interactiveType as string | undefined;

    if (type === 'portal') {
      const targetScene = hitObj.userData.targetScene as SceneId;
      playPortalTransition();
      dreamStore.switchScene(targetScene);
      this.activateScene(targetScene);
      return;
    }

    // Secret 1: Solitary Bed
    if (type === 'bed') {
      playCassetteClick();
      if (dreamStore.getState().bedPromptOpen) {
        this.triggerBedSleepSequence();
      } else {
        dreamStore.setBedPromptOpen(true);
      }
      return;
    }

    // Secret 2: White Obelisk or Eye Mushrooms (3 clicks -> Seraph)
    if (type === 'obelisk' || type === 'mushroom') {
      playCassetteClick();
      this.obeliskClicks++;
      liveRefs.glitchBurst = 0.25;
      if (this.obeliskClicks >= 3) {
        this.obeliskClicks = 0;
        this.summonSeraphNow();
      } else {
        dreamStore.pushLog(`Resonancia en el obelisco (${this.obeliskClicks}/3)...`);
      }
      return;
    }

    // Secret 4: Hallway Ajar Door Eye (4s blackout + all eyes close)
    if (type === 'ajar_door') {
      playPowerCutThud();
      window.setTimeout(() => playSyntheticWhisper(), 260);
      liveRefs.hallwayBlackout = 4.0;
      liveRefs.cameraShake = 0.22;
      dreamStore.unlockSecret('dont_look_inside');
      return;
    }

    // Secret 5: Arcade UV Glitch CD
    if (type === 'glitch_cd') {
      playWin98Chime();
      dreamStore.triggerWebcore98(true);
      return;
    }

    // Secret 7: Broken 404 Hyperlink
    if (type === 'broken_link') {
      playGlitchTearSfx();
      liveRefs.glitchBurst = 1.0;
      liveRefs.cameraShake = 0.2;
      dreamStore.unlockSecret('broken_hyperlink');
      return;
    }

    // Secret 8: Meatcore Pulsating Heart Altar
    if (type === 'meat_heart') {
      playHeartbeatThump();
      liveRefs.heartbeatBoost = 1.0;
      liveRefs.cameraShake = 0.24;
      dreamStore.unlockSecret('visceral_pulse');
      return;
    }

    const res = this.entityManager.handleHit(hitObj, liveRefs.anomalyFactor);
    if (res.handled) {
      liveRefs.cameraShake = Math.max(liveRefs.cameraShake, res.shakeImpulse);
    }
  }

  private updateHoverRaycast(): void {
    const currentScene = this.scenes[this.activeSceneId];
    const targets = [
      ...currentScene.getInteractiveObjects(),
      ...this.entityManager.getInteractiveObjects(),
    ];
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(targets, false);

    if (this.hoveredPortal) {
      this.hoveredPortal.setHovered(false);
      this.hoveredPortal = null;
    }

    if (hits.length > 0) {
      const obj = hits[0].object;
      this.hoveredObject = obj;
      if (obj.userData.portalRef) {
        this.hoveredPortal = obj.userData.portalRef as PortalDoor;
        this.hoveredPortal.setHovered(true);
      }
      const label = (obj.userData.label as string) || null;
      dreamStore.setPortalHint(label);
      this.renderer.domElement.style.cursor = 'pointer';
    } else {
      this.hoveredObject = null;
      dreamStore.setPortalHint(null);
      this.renderer.domElement.style.cursor = this.isPointerDown ? 'grabbing' : 'grab';
    }
  }

  private loop = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;
    const state = dreamStore.getState();

    // Sync Seraph if triggered via Bestiary Lucid Mode
    if (state.seraphActive && !this.seraphSummonedRef) {
      this.seraphSummonedRef = true;
      this.entityManager.seraph.summon();
    }

    if (liveRefs.hallwayBlackout > 0) {
      liveRefs.hallwayBlackout = Math.max(0, liveRefs.hallwayBlackout - dt);
    }
    if (liveRefs.heartbeatBoost > 0) {
      liveRefs.heartbeatBoost = Math.max(0, liveRefs.heartbeatBoost - dt * 0.12);
    }

    // Bed sleep camera tilt sequence -> teleport to Arcade UV (Secret 1)
    if (this.bedSleeping) {
      this.bedSleepTimer += dt;
      liveRefs.bedTilt = Math.min(1, this.bedSleepTimer / 1.4);
      liveRefs.glitchBurst = Math.max(liveRefs.glitchBurst, liveRefs.bedTilt * 0.7);
      if (this.bedSleepTimer >= 1.55) {
        this.bedSleeping = false;
        liveRefs.bedTilt = 0;
        audioEngine.setSlowedReverb(dreamStore.getState().slowedReverb);
        playPortalTransition();
        dreamStore.switchScene('arcade');
        this.activateScene('arcade');
        dreamStore.unlockSecret('dream_within_dream');
      }
    }

    this.updateHoverRaycast();

    const entityRes = this.entityManager.update(
      dt,
      elapsed,
      this.pointerNdc.x,
      this.pointerNdc.y,
      this.hoveredObject,
      liveRefs.anomalyFactor,
      this.camera.position,
      this.activeSceneId
    );

    const visitBias = state.visitCount >= 2 ? 0.12 : 0;
    const timeBias = state.sessionSeconds >= 90 ? 0.16 : (state.sessionSeconds / 90) * 0.06;
    const modeBias = state.isAnomalyMode ? 0.85 : 0.04;
    const targetAnomaly = Math.min(
      1,
      modeBias +
        visitBias +
        timeBias +
        entityRes.proximityBoost * 0.42 +
        state.smilerIntensity * 0.35
    );
    const nextAnomaly =
      liveRefs.anomalyFactor +
      (targetAnomaly - liveRefs.anomalyFactor) * (1 - Math.exp(-dt * 2.4));

    dreamStore.syncAnomalyFactorFromLoop(nextAnomaly);
    audioEngine.setAnomalyFactor(nextAnomaly);

    // Fog interpolation (respecting Arcade UV, Blackout, Seraph & Lucid Tint)
    const fog = this.scene.fog as THREE.FogExp2;
    let fogDay =
      this.activeSceneId === 'poolrooms'
        ? '#7DF9FF'
        : this.activeSceneId === 'hallway'
          ? '#6a4060'
          : this.activeSceneId === 'arcade'
            ? '#0a0418'
            : this.activeSceneId === 'broken_web'
              ? '#07020c'
              : this.activeSceneId === 'meatcore'
                ? '#30040c'
                : '#B8B8FF';

    if (state.lucidSkyTint === 'magenta') fogDay = '#b8429e';
    else if (state.lucidSkyTint === 'cyan') fogDay = '#36b5d8';
    else if (state.lucidSkyTint === 'golden') fogDay = '#e0a96d';

    const fogNight = this.activeSceneId === 'hallway' ? '#090617' : '#140624';
    fog.color.set(lerpHex(fogDay, fogNight, nextAnomaly));
    if (liveRefs.hallwayBlackout > 0.05 && this.activeSceneId === 'hallway') {
      fog.color.set('#020105');
    }
    fog.density =
      (this.activeSceneId === 'hallway' ? 0.028 : this.activeSceneId === 'arcade' ? 0.022 : 0.013) +
      nextAnomaly * 0.012;

    this.scenes[this.activeSceneId].update(dt, elapsed, nextAnomaly);

    // Camera drag/look + first-person walking + head-bob + parallax + shake + bed tilt
    const camSmooth = 1 - Math.exp(-dt * 7.5);
    this.currentYaw += (this.targetYaw - this.currentYaw) * camSmooth;
    this.currentPitch += (this.targetPitch - this.currentPitch) * camSmooth;

    let forwardInput = liveRefs.moveForward;
    if (this.keysPressed.has('KeyW') || this.keysPressed.has('ArrowUp')) forwardInput += 1;
    if (this.keysPressed.has('KeyS') || this.keysPressed.has('ArrowDown')) forwardInput -= 1;

    let strafeInput = liveRefs.moveStrafe;
    if (this.keysPressed.has('KeyD') || this.keysPressed.has('ArrowRight')) strafeInput += 1;
    if (this.keysPressed.has('KeyA') || this.keysPressed.has('ArrowLeft')) strafeInput -= 1;

    forwardInput = THREE.MathUtils.clamp(forwardInput, -1, 1);
    strafeInput = THREE.MathUtils.clamp(strafeInput, -1, 1);

    const moveMag = Math.hypot(forwardInput, strafeInput);
    let headBob = 0;

    if (moveMag > 0.05 && state.entered && !this.bedSleeping) {
      const speed = 4.6 * dt;
      const nf = forwardInput / Math.max(1, moveMag);
      const ns = strafeInput / Math.max(1, moveMag);

      const fwdX = -Math.sin(this.currentYaw);
      const fwdZ = -Math.cos(this.currentYaw);
      const rightX = Math.cos(this.currentYaw);
      const rightZ = -Math.sin(this.currentYaw);

      this.playerPos.x += (fwdX * nf + rightX * ns) * speed;
      this.playerPos.z += (fwdZ * nf + rightZ * ns) * speed;

      // Per-scene walkable collision bounds
      const bounds: Record<SceneId, [number, number, number, number]> = {
        hallway: [-2.8, 2.8, -28, 4.5],
        meatcore: [-4.8, 4.8, -28, 4.5],
        poolrooms: [-18, 18, -22, 16],
        arcade: [-17, 17, -18, 16],
        broken_web: [-22, 22, -22, 12],
        meadow: [-13.5, 13.5, -26, 12],
      };
      const [minX, maxX, minZ, maxZ] = bounds[this.activeSceneId];
      this.playerPos.x = THREE.MathUtils.clamp(this.playerPos.x, minX, maxX);
      this.playerPos.z = THREE.MathUtils.clamp(this.playerPos.z, minZ, maxZ);

      this.walkPhase += dt * 9.5;
      headBob = Math.sin(this.walkPhase) * 0.065;

      this.stepCooldown -= dt;
      if (this.stepCooldown <= 0) {
        this.stepCooldown = 0.46;
        playFootstep(this.activeSceneId);
      }
    } else {
      this.stepCooldown = 0;
    }

    const parallaxX = this.pointerNdc.x * 0.16;
    const parallaxY = this.pointerNdc.y * 0.1;

    liveRefs.cameraShake = Math.max(liveRefs.cameraShake - dt * 0.45, entityRes.shake);
    const shakeX = (Math.random() - 0.5) * liveRefs.cameraShake;
    const shakeY = (Math.random() - 0.5) * liveRefs.cameraShake;

    this.camera.position.set(
      this.playerPos.x + parallaxX + shakeX,
      this.playerPos.y + headBob - liveRefs.bedTilt * 1.15 + parallaxY + shakeY,
      this.playerPos.z - liveRefs.bedTilt * 1.2
    );
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.currentYaw - this.pointerNdc.x * 0.06;
    this.camera.rotation.x = this.currentPitch + this.pointerNdc.y * 0.04 + liveRefs.bedTilt * 0.45;
    this.camera.rotation.z = liveRefs.bedTilt * 0.22;

    liveRefs.glitchBurst = Math.max(0, liveRefs.glitchBurst - dt * 1.4);

    this.pipeline.update(
      elapsed,
      nextAnomaly,
      liveRefs.vhsManualIntensity,
      liveRefs.glitchBurst
    );
    this.pipeline.render();
  };

  public captureFrame(): HTMLCanvasElement {
    this.pipeline.render();
    return this.renderer.domElement;
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);

    Object.values(this.scenes).forEach((s) => s.dispose());
    this.pipeline.dispose();
    this.renderer.dispose();
    if (dom.parentElement === this.container) {
      this.container.removeChild(dom);
    }
  }
}
