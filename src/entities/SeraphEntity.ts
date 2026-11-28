import * as THREE from 'three';
import {
  createEngravingWingTexture,
  createEyeIrisTexture,
  createSeraphBannerTexture,
} from '../engine/proceduralTextures';

interface HaloEye {
  mesh: THREE.Mesh;
  lid: THREE.Mesh;
  angle: number;
}

export class SeraphEntity {
  public readonly group = new THREE.Group();
  private innerRing = new THREE.Group();
  private outerRing = new THREE.Group();
  private haloEyes: HaloEye[] = [];
  private active = false;
  private targetY = 5.4;

  constructor() {
    this.group.visible = false;
    this.group.position.set(0, 17, -14.5);

    const eyeTex = createEyeIrisTexture();
    const wingTex = createEngravingWingTexture();

    // Giant central eye
    const mainEye = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 28, 28),
      new THREE.MeshStandardMaterial({
        map: eyeTex,
        emissive: '#FFFCE8',
        emissiveIntensity: 0.3,
        roughness: 0.15,
      })
    );
    mainEye.rotation.y = -Math.PI / 2;
    this.group.add(mainEye);

    // Golden-iridescent ring halo
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.08, 12, 48),
      new THREE.MeshStandardMaterial({
        color: '#FFFCE8',
        emissive: '#ff2df0',
        emissiveIntensity: 0.75,
      })
    );
    this.group.add(halo);

    // Secondary eyes along halo ring blinking in waves
    const secEyeMat = new THREE.MeshStandardMaterial({
      map: eyeTex,
      emissive: '#7DF9FF',
      emissiveIntensity: 0.25,
    });
    const lidMat = new THREE.MeshStandardMaterial({ color: '#240B36', side: THREE.DoubleSide });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const holder = new THREE.Group();
      holder.position.set(Math.cos(a) * 2.15, Math.sin(a) * 2.15, 0.08);
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), secEyeMat);
      mesh.rotation.y = -Math.PI / 2;
      const lid = new THREE.Mesh(
        new THREE.SphereGeometry(0.255, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
        lidMat
      );
      lid.rotation.x = -Math.PI * 0.5;
      holder.add(mesh, lid);
      this.group.add(holder);
      this.haloEyes.push({ mesh, lid, angle: a });
    }

    // Multiple concentric rings of procedural feathered wings
    const wingGeo = new THREE.PlaneGeometry(2.5, 1.3);
    wingGeo.translate(1.25, 0, 0);
    const wingMat = new THREE.MeshBasicMaterial({
      map: wingTex,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });

    for (let i = 0; i < 6; i++) {
      const w = new THREE.Mesh(wingGeo, wingMat);
      w.rotation.z = (i / 6) * Math.PI * 2;
      this.innerRing.add(w);
    }
    this.innerRing.position.z = -0.3;
    this.group.add(this.innerRing);

    for (let i = 0; i < 8; i++) {
      const w = new THREE.Mesh(wingGeo, wingMat);
      w.scale.setScalar(1.25);
      w.rotation.z = (i / 8) * Math.PI * 2 + 0.2;
      this.outerRing.add(w);
    }
    this.outerRing.position.z = -0.7;
    this.group.add(this.outerRing);

    // Floating serif banner: "Be not afraid // No tengas miedo"
    const bannerTex = createSeraphBannerTexture();
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 0.8),
      new THREE.MeshBasicMaterial({ map: bannerTex, transparent: true, side: THREE.DoubleSide })
    );
    banner.position.set(0, -2.95, 0.2);
    this.group.add(banner);
  }

  public summon(): void {
    this.active = true;
    this.group.visible = true;
    this.group.position.y = 16.5;
  }

  public update(dt: number, elapsed: number): void {
    if (!this.active) return;

    const hoverY = this.targetY + Math.sin(elapsed * 1.1) * 0.28;
    this.group.position.y += (hoverY - this.group.position.y) * (1 - Math.exp(-dt * 2.2));

    this.innerRing.rotation.z += dt * 0.35;
    this.outerRing.rotation.z -= dt * 0.22;

    // Wave-like blinking across halo secondary eyes
    for (const he of this.haloEyes) {
      const wave = Math.sin(elapsed * 2.8 - he.angle * 2.0);
      const close = wave > 0.78 ? (wave - 0.78) / 0.22 : 0;
      he.lid.rotation.x = -Math.PI * 0.5 + close * 1.45;
    }
  }
}
