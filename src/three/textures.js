import * as THREE from 'three';

export function createZincSpangleTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9aa6b4';
  ctx.fillRect(0, 0, 512, 512);
  let s = 42;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < 720; i++) {
    const x = rnd() * 512, y = rnd() * 512, r = 7 + rnd() * 21;
    const b = Math.floor(134 + rnd() * 78);
    ctx.fillStyle = `rgb(${b}, ${b + 5}, ${b + 12})`;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + rnd() * 0.4;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPowderCoatBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(256, 256);
  let s = 1337;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(110 + rnd() * 42);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}

export function createBrushedMetalTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  let s = 9001;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let y = 0; y < 256; y++) {
    const v = Math.floor(105 + rnd() * 55);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  return tex;
}

export function createThreadBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const ctx = c.getContext('2d');
  for (let y = 0; y < 128; y++) {
    const v = Math.floor(128 + 115 * Math.sin((y / 128) * Math.PI * 2 * 18));
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 64, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  return tex;
}

export function createKnurlBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#303030';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 3;
  for (let i = -128; i < 256; i += 10) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 128, 128); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i + 128, 0); ctx.lineTo(i, 128); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

export function createKamoerLabelTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#2563eb'; ctx.fillRect(10, 14, 8, 42);
  ctx.font = 'bold 24px Inter, sans-serif'; ctx.fillStyle = '#1e3a8a'; ctx.fillText('Kamoer', 26, 40);
  ctx.font = 'bold 16px "JetBrains Mono", monospace'; ctx.fillStyle = '#0f172a'; ctx.fillText('NKP-DA-S10B', 26, 66);
  ctx.font = '600 13px "JetBrains Mono", monospace'; ctx.fillStyle = '#334155'; ctx.fillText('DC 24V  85mL/min', 26, 92);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBadgeTexture(line1, line2, border = '#38bdf8', textCol = '#e0f2fe') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 512, 112);
  ctx.strokeStyle = border; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 504, 104);
  ctx.font = 'bold 30px "JetBrains Mono", monospace';
  ctx.fillStyle = textCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (line2) {
    ctx.fillText(line1, 256, 38);
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(line2, 256, 78);
  } else {
    ctx.fillText(line1, 256, 56);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
