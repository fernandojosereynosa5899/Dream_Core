import * as THREE from 'three';
import type { SceneId } from '../../state/types';
import { createPortalLabelTexture } from '../proceduralTextures';

export interface EntitySpawnAnchor {
  observerPos: THREE.Vector3;
  crtPos: THREE.Vector3;
  eyeOrbitCenter: THREE.Vector3;
}

export interface LiminalScene {
  readonly id: SceneId;
  readonly group: THREE.Group;
  enter(visitCount: number): void;
  exit(): void;
  update(dt: number, elapsed: number, anomalyFactor: number): void;
  getInteractiveObjects(): THREE.Object3D[];
  getSpawnAnchors(): EntitySpawnAnchor;
  dispose(): void;
}

export class PortalDoor {
  public readonly group: THREE.Group;
  public readonly hitbox: THREE.Mesh;
  private innerMat: THREE.ShaderMaterial;
  private frameMat: THREE.MeshStandardMaterial;
  private baseY: number;
  private phase: number;

  constructor(
    targetScene: SceneId,
    label: string,
    position: THREE.Vector3,
    rotationY: number
  ) {
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.group.rotation.y = rotationY;
    this.baseY = position.y;
    this.phase = position.x * 0.7 + position.z * 0.4;

    this.frameMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFFCE8'),
      emissive: new THREE.Color('#7DF9FF'),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2,
    });

    // Floating doorframe (left, right, top, threshold)
    const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.24), this.frameMat);
    leftPost.position.set(-0.95, 0, 0);
    const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.24), this.frameMat);
    rightPost.position.set(0.95, 0, 0);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.2, 0.26), this.frameMat);
    lintel.position.set(0, 1.62, 0);
    const threshold = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.14, 0.26), this.frameMat);
    threshold.position.set(0, -1.62, 0);

    this.group.add(leftPost, rightPost, lintel, threshold);

    // Inner swirling portal shader plane
    this.innerMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uAnomaly: { value: 0 },
        uHover: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uAnomaly;
        uniform float uHover;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv - 0.5;
          float r = length(p);
          float a = atan(p.y, p.x);
          float swirl = sin(r * 16.0 - uTime * 2.8 + a * 2.0) * 0.5 + 0.5;

          vec3 colDream = mix(vec3(0.49, 0.92, 0.96), vec3(0.95, 0.72, 0.85), swirl);
          vec3 colAnom = mix(vec3(0.0, 0.78, 0.92), vec3(0.96, 0.12, 0.38), swirl);
          vec3 col = mix(colDream, colAnom, uAnomaly);

          float core = smoothstep(0.55, 0.05, r);
          col += vec3(0.92, 0.88, 0.96) * core * (0.18 + uHover * 0.24);
          float alpha = 0.76 + core * 0.18 + uHover * 0.06;

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
        }
      `,
    });

    this.hitbox = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 3.05), this.innerMat);
    this.hitbox.userData = {
      interactiveType: 'portal',
      targetScene,
      label,
      portalRef: this,
    };
    this.group.add(this.hitbox);

    // Floating destination plaque above portal
    const labelTex = createPortalLabelTexture(label);
    const labelPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 0.62),
      new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, side: THREE.DoubleSide })
    );
    labelPlane.position.set(0, 2.25, 0);
    this.group.add(labelPlane);
  }

  public setHovered(hovered: boolean): void {
    this.innerMat.uniforms.uHover.value = hovered ? 1.0 : 0.0;
    this.frameMat.emissiveIntensity = hovered ? 1.15 : 0.35;
  }

  public update(elapsed: number, anomalyFactor: number): void {
    this.group.position.y = this.baseY + Math.sin(elapsed * 1.4 + this.phase) * 0.18;
    this.innerMat.uniforms.uTime.value = elapsed;
    this.innerMat.uniforms.uAnomaly.value = anomalyFactor;
    this.frameMat.emissive.set(anomalyFactor > 0.5 ? '#FF003C' : '#7DF9FF');
  }
}
