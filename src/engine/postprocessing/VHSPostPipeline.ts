import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { VHSShader } from '../shaders/vhsPostShader';

export class VHSPostPipeline {
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private vhsPass: ShaderPass;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.Camera,
    width: number,
    height: number
  ) {
    this.composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.48,
      0.65,
      0.72
    );
    this.composer.addPass(this.bloomPass);

    this.vhsPass = new ShaderPass(VHSShader);
    this.composer.addPass(this.vhsPass);
  }

  public update(
    elapsed: number,
    anomalyFactor: number,
    manualVhs: number,
    glitchBurst: number
  ): void {
    this.bloomPass.strength = 0.24 + anomalyFactor * 0.22;
    this.bloomPass.threshold = 0.88 - anomalyFactor * 0.14;

    this.vhsPass.uniforms.uTime.value = elapsed;
    this.vhsPass.uniforms.uAnomaly.value = anomalyFactor;
    this.vhsPass.uniforms.uManualVhs.value = manualVhs;
    this.vhsPass.uniforms.uGlitchBurst.value = glitchBurst;
  }

  public render(): void {
    this.composer.render();
  }

  public setSize(width: number, height: number): void {
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
  }

  public dispose(): void {
    this.composer.dispose();
  }
}
