import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createWetTileTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const tiles = 8;
  const step = size / tiles;

  ctx.fillStyle = '#e7f8fa';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const shade = 232 + Math.floor(Math.sin(x * 1.7 + y * 2.3) * 10);
      const blueShift = 248 + Math.floor(Math.cos(x * 2.1 - y) * 6);
      ctx.fillStyle = `rgb(${shade - 10}, ${shade + 4}, ${Math.min(255, blueShift)})`;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);

      // Subtle glossy diagonal sheen
      const grad = ctx.createLinearGradient(
        x * step,
        y * step,
        (x + 1) * step,
        (y + 1) * step
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      grad.addColorStop(0.5, 'rgba(125, 249, 255, 0.08)');
      grad.addColorStop(1, 'rgba(40, 120, 140, 0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
    }
  }

  // Grout lines with slight damp discoloration
  ctx.strokeStyle = 'rgba(120, 155, 165, 0.72)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= tiles; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Subtle water stains
  for (let i = 0; i < 18; i++) {
    const rx = (Math.sin(i * 45.1) * 0.5 + 0.5) * size;
    const ry = (Math.cos(i * 23.7) * 0.5 + 0.5) * size;
    const r = 18 + (i % 5) * 10;
    const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, r);
    g.addColorStop(0, 'rgba(125, 249, 255, 0.14)');
    g.addColorStop(1, 'rgba(125, 249, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(rx, ry, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRetroGrassTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#8EE4AF';
  ctx.fillRect(0, 0, size, size);

  // 2000s saturated mottled patches
  for (let i = 0; i < 900; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 19341.123) % 1;
    const px = Math.abs(x) * size;
    const py = Math.abs(y) * size;
    const bright = i % 3 === 0 ? '#A9F5C2' : i % 3 === 1 ? '#64D493' : '#76E09F';
    ctx.fillStyle = bright;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(px, py, 6 + (i % 8), 3 + (i % 5));
  }
  ctx.globalAlpha = 1;

  // Fine retro grass blades
  for (let i = 0; i < 2400; i++) {
    const px = Math.abs((Math.sin(i * 91.7) * 9817.3) % 1) * size;
    const py = Math.abs((Math.cos(i * 37.2) * 5129.7) % 1) * size;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(42, 140, 88, 0.35)' : 'rgba(218, 255, 226, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + ((i % 3) - 1) * 2, py - 5 - (i % 4));
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRetroCarpetTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#231331';
  ctx.fillRect(0, 0, size, size);

  // Pixelated diamond grid
  const cell = 32;
  ctx.strokeStyle = '#3d1f4e';
  ctx.lineWidth = 2;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      ctx.beginPath();
      ctx.moveTo(x + cell / 2, y + 2);
      ctx.lineTo(x + cell - 2, y + cell / 2);
      ctx.lineTo(x + cell / 2, y + cell - 2);
      ctx.lineTo(x + 2, y + cell / 2);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Retro arcade-style neon confetti flecks
  const palette = ['#00F0FF', '#FF4D6D', '#B8B8FF', '#8EE4AF'];
  for (let i = 0; i < 180; i++) {
    const px = Math.floor(Math.abs((Math.sin(i * 19.3) * 4123.7) % 1) * 64) * 4;
    const py = Math.floor(Math.abs((Math.cos(i * 53.1) * 7821.1) % 1) * 64) * 4;
    ctx.fillStyle = palette[i % palette.length];
    ctx.globalAlpha = 0.48;
    ctx.fillRect(px, py, 4, 4);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.repeat.set(3, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEyeIrisTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  // Sclera base
  ctx.fillStyle = '#E8F1F2';
  ctx.fillRect(0, 0, size, size);

  // Subtle radial shading on sclera
  const scleraGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  scleraGrad.addColorStop(0, '#FFFFFF');
  scleraGrad.addColorStop(0.65, '#E2ECEF');
  scleraGrad.addColorStop(1, '#9BA5B4');
  ctx.fillStyle = scleraGrad;
  ctx.fillRect(0, 0, size, size);

  // Fine red capillaries near outer edges
  ctx.strokeStyle = 'rgba(255, 0, 60, 0.28)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.08;
    const rStart = 128 + (i % 4) * 10;
    const rEnd = 225;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rStart, cy + Math.sin(angle) * rStart);
    const midA = angle + Math.sin(i * 4.2) * 0.12;
    ctx.quadraticCurveTo(
      cx + Math.cos(midA) * ((rStart + rEnd) * 0.5),
      cy + Math.sin(midA) * ((rStart + rEnd) * 0.5),
      cx + Math.cos(angle + 0.05) * rEnd,
      cy + Math.sin(angle + 0.05) * rEnd
    );
    ctx.stroke();
  }

  // Iris outer limbal ring
  const irisRadius = 112;
  const irisGrad = ctx.createRadialGradient(cx, cy, 24, cx, cy, irisRadius);
  irisGrad.addColorStop(0, '#090617');
  irisGrad.addColorStop(0.32, '#00F0FF');
  irisGrad.addColorStop(0.68, '#3B1E7A');
  irisGrad.addColorStop(0.92, '#1A0B2E');
  irisGrad.addColorStop(1, '#090617');

  ctx.beginPath();
  ctx.arc(cx, cy, irisRadius, 0, Math.PI * 2);
  ctx.fillStyle = irisGrad;
  ctx.fill();

  // Radial iris fibers
  for (let i = 0; i < 220; i++) {
    const a = (i / 220) * Math.PI * 2;
    const r1 = 36 + (i % 5) * 4;
    const r2 = irisRadius - 6 - (i % 7) * 3;
    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(125, 249, 255, 0.45)'
        : i % 3 === 1
          ? 'rgba(247, 198, 217, 0.25)'
          : 'rgba(14, 8, 30, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a + 0.015) * r2, cy + Math.sin(a + 0.015) * r2);
    ctx.stroke();
  }

  // Specular highlight
  ctx.fillStyle = 'rgba(255, 252, 232, 0.9)';
  ctx.beginPath();
  ctx.ellipse(cx - 28, cy - 30, 14, 9, -0.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEngravingWingTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const [canvas, ctx] = makeCanvas(w, h);
  ctx.clearRect(0, 0, w, h);

  // Surrealist etching/woodcut wing silhouette + fine ink lines
  ctx.save();
  for (let f = 0; f < 16; f++) {
    const t = f / 15;
    const baseAngle = -0.35 + t * 0.95;
    const len = 215 - t * 95;
    const startX = 24 + t * 32;
    const startY = 128 + t * 28;

    const endX = startX + Math.cos(baseAngle) * len;
    const endY = startY + Math.sin(baseAngle) * len * 0.55 - (1 - t) * 58;

    // Feather body
    ctx.fillStyle = f % 2 === 0 ? 'rgba(255, 252, 232, 0.92)' : 'rgba(218, 240, 255, 0.85)';
    ctx.strokeStyle = '#1b112c';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(
      (startX + endX) * 0.52,
      Math.min(startY, endY) - 22,
      endX,
      endY
    );
    ctx.quadraticCurveTo(
      (startX + endX) * 0.48,
      Math.max(startY, endY) + 12,
      startX,
      startY + 10
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Engraving cross-hatching lines inside feather
    ctx.strokeStyle = 'rgba(45, 30, 62, 0.55)';
    ctx.lineWidth = 1;
    for (let k = 1; k <= 7; k++) {
      const kt = k / 8;
      const hx = startX + (endX - startX) * kt;
      const hy = startY + (endY - startY) * kt;
      ctx.beginPath();
      ctx.moveTo(hx, hy - 4);
      ctx.lineTo(hx + 7, hy + 5);
      ctx.stroke();
    }
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDoorPlaqueTexture(doorNumber: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = '#140c21';
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = '#7DF9FF';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 240, 112);

  ctx.fillStyle = '#FFFCE8';
  ctx.font = 'bold 58px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(doorNumber, 128, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPortalLabelTexture(label: string): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 128);
  ctx.clearRect(0, 0, 512, 128);

  ctx.fillStyle = 'rgba(9, 6, 23, 0.72)';
  ctx.fillRect(16, 22, 480, 84);
  ctx.strokeStyle = 'rgba(125, 249, 255, 0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(16, 22, 480, 84);

  ctx.fillStyle = '#FFFCE8';
  ctx.font = 'italic 30px "Times New Roman", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#7DF9FF';
  ctx.shadowBlur = 12;
  ctx.fillText(label, 256, 65);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPeelingPinkWallTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#dfb5c5';
  ctx.fillRect(0, 0, size, size);

  // Peeling plaster patches and damp streaks
  for (let i = 0; i < 65; i++) {
    const x = Math.abs((Math.sin(i * 19.7) * 8191.3) % 1) * size;
    const y = Math.abs((Math.cos(i * 43.1) * 5217.9) % 1) * size;
    const rw = 26 + (i % 6) * 18;
    const rh = 18 + (i % 5) * 14;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(176, 128, 148, 0.42)' : 'rgba(247, 224, 232, 0.38)';
    ctx.fillRect(x, y, rw, rh);
    ctx.strokeStyle = 'rgba(110, 72, 92, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, rw, rh);
  }

  // Subtle vertical grime streaks
  for (let i = 0; i < 40; i++) {
    const x = (i / 40) * size + (i % 3) * 5;
    const g = ctx.createLinearGradient(x, 0, x, size);
    g.addColorStop(0, 'rgba(65, 38, 58, 0.22)');
    g.addColorStop(0.5, 'rgba(65, 38, 58, 0.04)');
    g.addColorStop(1, 'rgba(40, 22, 42, 0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 6, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArcadeCarpetTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);

  // Matte UV black base
  ctx.fillStyle = '#07050d';
  ctx.fillRect(0, 0, size, size);

  const neon = ['#ff2df0', '#00f0ff', '#39ff14', '#ffe600', '#ff4d6d'];

  // Classic 90s bowling/arcade squiggles, zigzags, triangles and stars
  for (let i = 0; i < 110; i++) {
    const x = Math.abs((Math.sin(i * 17.3) * 4911.7) % 1) * size;
    const y = Math.abs((Math.cos(i * 29.9) * 7321.1) % 1) * size;
    const col = neon[i % neon.length];
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 3;

    const kind = i % 4;
    if (kind === 0) {
      // Zigzag squiggle
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 12, y - 10);
      ctx.lineTo(x + 24, y + 6);
      ctx.lineTo(x + 36, y - 6);
      ctx.stroke();
    } else if (kind === 1) {
      // Hollow neon triangle
      ctx.beginPath();
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x + 12, y + 10);
      ctx.lineTo(x - 12, y + 10);
      ctx.closePath();
      ctx.stroke();
    } else if (kind === 2) {
      // 4-point star
      ctx.beginPath();
      ctx.moveTo(x, y - 11);
      ctx.lineTo(x + 3, y - 3);
      ctx.lineTo(x + 11, y);
      ctx.lineTo(x + 3, y + 3);
      ctx.lineTo(x, y + 11);
      ctx.lineTo(x - 3, y + 3);
      ctx.lineTo(x - 11, y);
      ctx.lineTo(x - 3, y - 3);
      ctx.closePath();
      ctx.fill();
    } else {
      // Confetti arc
      ctx.beginPath();
      ctx.arc(x, y, 9, 0.2, Math.PI * 1.4);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArcadeMuralTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const [canvas, ctx] = makeCanvas(w, h);

  // UV deep space wall
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#070312');
  bg.addColorStop(0.7, '#110626');
  bg.addColorStop(1, '#091f17');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Dark green neon-rimmed painted hills
  ctx.fillStyle = '#0c3322';
  ctx.strokeStyle = '#39ff14';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.72);
  ctx.quadraticCurveTo(w * 0.25, h * 0.56, w * 0.52, h * 0.74);
  ctx.quadraticCurveTo(w * 0.78, h * 0.90, w, h * 0.66);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing neon shooting stars & planets
  const colors = ['#ff2df0', '#00d4ff', '#39ff14'];
  for (let i = 0; i < 16; i++) {
    const sx = 60 + ((i * 137) % (w - 120));
    const sy = 45 + ((i * 73) % (h * 0.55));
    const col = colors[i % colors.length];
    ctx.save();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 14;
    ctx.lineWidth = 3;

    // Shooting tail
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - 68, sy + 28);
    ctx.stroke();

    // Star head
    ctx.beginPath();
    ctx.arc(sx, sy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ringed UV planet
  ctx.save();
  ctx.strokeStyle = '#ff2df0';
  ctx.fillStyle = '#1b093a';
  ctx.shadowColor = '#ff2df0';
  ctx.shadowBlur = 16;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.28, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#00d4ff';
  ctx.beginPath();
  ctx.ellipse(w * 0.72, h * 0.28, 76, 18, -0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSeraphBannerTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(768, 128);
  ctx.clearRect(0, 0, 768, 128);

  ctx.fillStyle = 'rgba(18, 4, 34, 0.76)';
  ctx.fillRect(16, 18, 736, 92);
  ctx.strokeStyle = '#F7C6D9';
  ctx.lineWidth = 3;
  ctx.strokeRect(16, 18, 736, 92);

  ctx.fillStyle = '#FFFCE8';
  ctx.font = 'italic 34px "Times New Roman", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#ff2df0';
  ctx.shadowBlur = 16;
  ctx.fillText('Be not afraid  //  No tengas miedo', 384, 65);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBrokenHtmlSlabTexture(
  title: string,
  body: string,
  isLink = false
): THREE.CanvasTexture {
  const w = 512;
  const h = 340;
  const [canvas, ctx] = makeCanvas(w, h);

  ctx.fillStyle = isLink ? '#14040a' : '#d8d8dc';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = isLink ? '#7a001c' : '#000080';
  ctx.fillRect(0, 0, w, 40);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(title, 14, 27);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(22, 62, 74, 74);
  ctx.strokeStyle = '#606060';
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 62, 74, 74);
  ctx.strokeStyle = '#ff003c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(32, 72);
  ctx.lineTo(86, 126);
  ctx.moveTo(86, 72);
  ctx.lineTo(32, 126);
  ctx.stroke();

  ctx.fillStyle = isLink ? '#ff4d6d' : '#111111';
  ctx.font = 'bold 22px "Times New Roman", serif';
  ctx.fillText(isLink ? 'HTTP 404 // NO HAY RETORNO' : '404 Not Found', 116, 94);

  ctx.fillStyle = isLink ? '#00F0FF' : '#0000EE';
  ctx.font = '20px "Courier New", monospace';
  ctx.fillText(body, 22, 198);
  ctx.fillRect(22, 206, Math.min(w - 44, body.length * 12), 2);

  ctx.fillStyle = isLink ? '#ff003c' : '#555555';
  ctx.font = '15px "Courier New", monospace';
  ctx.fillText('Apache/1.3.4 (Unix) // 03:14:99', 22, 294);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBrokenGridFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);

  ctx.fillStyle = '#05020a';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255, 0, 60, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    const p = (i / 8) * size;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(0, 240, 255, 0.35)';
  ctx.font = 'bold 16px "Courier New", monospace';
  ctx.fillText('ERR_0314', 24, 48);
  ctx.fillText('404', 280, 300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 10);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
