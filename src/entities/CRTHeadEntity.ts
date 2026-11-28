import * as THREE from 'three';
import { playCassetteClick, playSmpteTone } from '../audio/sfx';
import { dreamStore } from '../state/dreamStore';
import { CRT_PHRASES } from './bestiaryData';

export class CRTHeadEntity {
  public readonly group = new THREE.Group();
  public readonly hitbox: THREE.Mesh;

  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private screenTex: THREE.CanvasTexture;
  private phraseIndex = 0;
  private phraseTimer = 0;
  private staticTimer = 0;
  private currentChannel = 0; // 0: static+phrases, 1: SMPTE 1999, 2: close-up eye, 3: 0314 leak
  private seenChannels = new Set<number>([0]);
  private basePos = new THREE.Vector3();
  private bodyMat: THREE.MeshStandardMaterial;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 256;
    this.canvas.height = 192;
    this.ctx = this.canvas.getContext('2d')!;

    this.screenTex = new THREE.CanvasTexture(this.canvas);
    this.screenTex.colorSpace = THREE.SRGBColorSpace;
    this.screenTex.magFilter = THREE.NearestFilter;

    // Humanoid silhouette below monitor with soft pastel rim fill
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: '#1b1130',
      emissive: '#7DF9FF',
      emissiveIntensity: 0.24,
      roughness: 0.65,
    });
    const rimFill = new THREE.PointLight('#7DF9FF', 3.5, 4.8, 1.5);
    rimFill.position.set(-0.7, 1.1, 1.2);
    this.group.add(rimFill);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 1.9, 12), this.bodyMat);
    torso.position.y = -1.2;
    const shoulders = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.45), this.bodyMat);
    shoulders.position.y = -0.35;
    this.group.add(torso, shoulders);

    // CRT TV Head Chassis
    const chassisMat = new THREE.MeshStandardMaterial({
      color: '#34294a',
      emissive: '#F7C6D9',
      emissiveIntensity: 0.1,
      roughness: 0.48,
      metalness: 0.28,
    });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.12, 1.05), chassisMat);
    chassis.position.y = 0.48;
    this.group.add(chassis);

    // Rabbit-ear antennas
    const antennaMat = new THREE.MeshStandardMaterial({ color: '#c8d4e0', metalness: 0.8 });
    for (const side of [-1, 1]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.95, 8), antennaMat);
      ant.position.set(side * 0.28, 1.38, -0.1);
      ant.rotation.z = side * -0.45;
      this.group.add(ant);
    }

    // Live Canvas screen
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 0.88),
      new THREE.MeshBasicMaterial({ map: this.screenTex })
    );
    screenPlane.position.set(0, 0.48, 0.535);
    this.group.add(screenPlane);

    this.hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.25, 1.2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hitbox.position.y = 0.48;
    this.hitbox.userData = {
      interactiveType: 'crt_head',
      label: 'CABEZA DE TV — CLIC PARA ZAPPING',
    };
    this.group.add(this.hitbox);

    this.renderCRTFrame(0);
  }

  public setAnchor(pos: THREE.Vector3): void {
    this.basePos.copy(pos);
    this.group.position.copy(pos);
  }

  private renderChannelStatic(anomalyFactor: number): void {
    const { width, height } = this.canvas;
    const img = this.ctx.createImageData(width, height);
    const data = img.data;

    for (let i = 0; i < data.length; i += 4) {
      const n = Math.floor(Math.random() * 215);
      data[i] = anomalyFactor > 0.55 && Math.random() > 0.92 ? 255 : n * 0.72;
      data[i + 1] = n * 0.95;
      data[i + 2] = Math.min(255, n + 35);
      data[i + 3] = 255;
    }
    this.ctx.putImageData(img, 0, 0);

    const barY = (Date.now() * 0.08) % height;
    this.ctx.fillStyle = 'rgba(9, 6, 23, 0.48)';
    this.ctx.fillRect(0, barY, width, 22);

    if (this.phraseTimer < 3.0) {
      const text = CRT_PHRASES[this.phraseIndex % CRT_PHRASES.length];
      this.ctx.fillStyle = 'rgba(9, 6, 23, 0.78)';
      this.ctx.fillRect(10, height / 2 - 26, width - 20, 52);

      const jitterX = (Math.random() - 0.5) * (2 + anomalyFactor * 5);
      this.ctx.font = 'bold 14px "Courier New", monospace';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillStyle = anomalyFactor > 0.5 ? '#FF003C' : '#00F0FF';
      this.ctx.fillText(text, width / 2 + jitterX, height / 2 - 1);
      this.ctx.fillStyle = '#E8F1F2';
      this.ctx.fillText(text, width / 2, height / 2);
    }
  }

  private renderChannelSMPTE(): void {
    const { width, height } = this.canvas;
    const topBars = ['#c0c0c0', '#c0c000', '#00c0c0', '#00c000', '#c000c0', '#c00000', '#0000c0'];
    const barW = width / topBars.length;
    topBars.forEach((c, idx) => {
      this.ctx.fillStyle = c;
      this.ctx.fillRect(idx * barW, 0, Math.ceil(barW), height * 0.68);
    });

    // Mid accent strip
    const midBars = ['#0000c0', '#131313', '#c000c0', '#131313', '#00c0c0', '#131313', '#c0c0c0'];
    midBars.forEach((c, idx) => {
      this.ctx.fillStyle = c;
      this.ctx.fillRect(idx * barW, height * 0.68, Math.ceil(barW), height * 0.12);
    });

    // Bottom PLUGE
    this.ctx.fillStyle = '#09091a';
    this.ctx.fillRect(0, height * 0.8, width, height * 0.2);
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(width * 0.22, height * 0.8, width * 0.18, height * 0.2);

    // Channel badge
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
    this.ctx.fillRect(width / 2 - 72, 16, 144, 24);
    this.ctx.fillStyle = '#FFFCE8';
    this.ctx.font = 'bold 13px "Courier New", monospace';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('CH-02 // 1999', width / 2, 32);
  }

  private renderChannelEye(): void {
    const { width, height } = this.canvas;
    this.ctx.fillStyle = '#090617';
    this.ctx.fillRect(0, 0, width, height);

    const t = Date.now() * 0.002;
    const jx = Math.sin(t * 2.1) * 8;
    const jy = Math.cos(t * 1.6) * 4;

    // Close-up staring eyeball
    this.ctx.fillStyle = '#E8F1F2';
    this.ctx.beginPath();
    this.ctx.ellipse(width / 2, height / 2, 108, 62, 0, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#00F0FF';
    this.ctx.beginPath();
    this.ctx.arc(width / 2 + jx, height / 2 + jy, 38, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#05010d';
    this.ctx.beginPath();
    this.ctx.arc(width / 2 + jx * 1.2, height / 2 + jy * 1.2, 18, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#FF003C';
    this.ctx.font = 'bold 12px "Courier New", monospace';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('CH-03 // TE RECONOZCO', width / 2, height - 16);
  }

  private renderChannelCode0314(): void {
    const { width, height } = this.canvas;
    this.ctx.fillStyle = '#05020c';
    this.ctx.fillRect(0, 0, width, height);

    // Corrupt scan bars
    for (let i = 0; i < 16; i++) {
      this.ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 0, 60, 0.22)' : 'rgba(0, 240, 255, 0.22)';
      this.ctx.fillRect(0, Math.random() * height, width, 4 + Math.random() * 8);
    }

    this.ctx.textAlign = 'center';
    this.ctx.fillStyle = '#00F0FF';
    this.ctx.font = 'bold 13px "Courier New", monospace';
    this.ctx.fillText('CH-04 // TRANSMISIÓN OCULTA', width / 2, 46);

    this.ctx.fillStyle = '#FF003C';
    this.ctx.font = 'bold 44px "Courier New", monospace';
    this.ctx.fillText('0314', width / 2 + (Math.random() - 0.5) * 3, 108);

    this.ctx.fillStyle = '#FFFCE8';
    this.ctx.font = 'bold 12px "Courier New", monospace';
    this.ctx.fillText('TECLEA EL CÓDIGO', width / 2, 152);
  }

  private renderCRTFrame(anomalyFactor: number): void {
    if (this.currentChannel === 0) {
      this.renderChannelStatic(anomalyFactor);
    } else if (this.currentChannel === 1) {
      this.renderChannelSMPTE();
    } else if (this.currentChannel === 2) {
      this.renderChannelEye();
    } else {
      this.renderChannelCode0314();
    }
    this.screenTex.needsUpdate = true;
  }

  public update(dt: number, elapsed: number, anomalyFactor: number): void {
    this.group.position.y = this.basePos.y + Math.sin(elapsed * 0.85 + 1.2) * 0.07;
    this.group.rotation.y = Math.sin(elapsed * 0.45) * 0.18 + 0.15;
    this.bodyMat.emissive.set(anomalyFactor > 0.5 ? '#FF003C' : '#7DF9FF');

    this.phraseTimer += dt;
    if (this.phraseTimer > 4.4) {
      this.phraseTimer = 0;
      this.phraseIndex = (this.phraseIndex + 1) % CRT_PHRASES.length;
    }

    this.staticTimer += dt;
    if (this.staticTimer >= 0.055) {
      this.staticTimer = 0;
      this.renderCRTFrame(anomalyFactor);
    }
  }

  public onClick(): void {
    this.currentChannel = (this.currentChannel + 1) % 4;
    this.seenChannels.add(this.currentChannel);
    this.phraseTimer = 0;
    this.phraseIndex = (this.phraseIndex + 1) % CRT_PHRASES.length;

    playCassetteClick();
    if (this.currentChannel === 1) {
      playSmpteTone();
    }

    const chNames = ['ESTÁTICA', 'BARRAS SMPTE 1999', 'OJO EN PRIMER PLANO', 'CÓDIGO 0314'];
    dreamStore.recordEntityEncounter(
      'crt_head',
      `Cabeza de TV sintonizó Canal ${this.currentChannel + 1}: ${chNames[this.currentChannel]}.`,
      4
    );

    if (this.seenChannels.size >= 4) {
      dreamStore.unlockSecret('cursed_zapping');
    }
  }
}
