/**
 * Studio-Grade Interactive Three.js PBR Isolation Modeller Engine
 * Supports RoomEnvironment IBL reflections, ACES Filmic tone mapping, smooth camera
 * presets, live 0-100% exploded views, X-Ray, CAD edges, live 3D millimeter dimension
 * bounding callouts, mechanical animations, and seamless Light/Dark studio sync.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createAtlasMaterials, buildNode3DModel } from './atlasGeometry.js';

function makeDimSprite(text, isDark) {
  const c = document.createElement('canvas');
  c.width = 280; c.height = 72;
  const g = c.getContext('2d');
  g.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.94)';
  g.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(3, 105, 161, 0.40)';
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(6, 10, 268, 52, 12);
  g.fill(); g.stroke();
  g.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  g.font = '700 28px "JetBrains Mono", ui-monospace, monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 140, 36);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true });
  const sp = new THREE.Sprite(mat);
  sp.renderOrder = 10;
  return sp;
}

export class IsolationModeller {
  constructor(mountEl) {
    this.mountEl = mountEl;
    this.isDark = false;
    this.explodeAmt = 0;
    this.xray = false;
    this.cadEdges = true;
    this.showDims = false;
    this.animateParts = true;
    this.autoRotate = false;
    this.currentGroup = null;
    this.dimsGroup = new THREE.Group();
    this.boundSize = new THREE.Vector3(100, 100, 100);
    this.boundRadius = 80;
    this.boundCenter = new THREE.Vector3(0, 40, 0);
    this.camLerp = null;
    this.animNodes = { rotors: [], floats: [], leds: [] };

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xedf0f4);

    const w = Math.max(320, mountEl.clientWidth || 640);
    const h = Math.max(260, mountEl.clientHeight || 480);

    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 16000);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    mountEl.innerHTML = '';
    mountEl.appendChild(this.renderer.domElement);

    // Studio IBL reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    // Studio 3-point lighting + grounded shadow plane
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.65);
    this.scene.add(this.hemi);

    this.keyLight = new THREE.DirectionalLight(0xfffdf8, 1.45);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.02;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0xdbeafe, 0.55);
    this.scene.add(this.rimLight);

    this.shadowMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), this.shadowMat);
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.position.y = -0.15;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);

    this.grid = new THREE.GridHelper(600, 24, 0xcbd5e1, 0xe2e8f0);
    this.grid.position.y = -0.25;
    this.grid.material.transparent = true;
    this.grid.material.opacity = 0.45;
    this.scene.add(this.grid);

    this.scene.add(this.dimsGroup);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.rotateSpeed = 0.85;
    this.controls.addEventListener('start', () => { this.camLerp = null; });

    this.mats = createAtlasMaterials();

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(mountEl);

    this._prevTime = performance.now();
    this._tick = this._tick.bind(this);
    this._raf = requestAnimationFrame(this._tick);
  }

  resize() {
    if (!this.mountEl) return;
    const w = this.mountEl.clientWidth;
    const h = this.mountEl.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  setTheme(dark) {
    this.isDark = !!dark;
    this.scene.background.setHex(dark ? 0x0d1422 : 0xedf0f4);
    this.hemi.color.setHex(dark ? 0xdbeafe : 0xffffff);
    this.hemi.groundColor.setHex(dark ? 0x1e293b : 0xcbd5e1);
    this.hemi.intensity = dark ? 0.55 : 0.68;
    this.shadowMat.opacity = dark ? 0.34 : 0.16;
    this.renderer.toneMappingExposure = dark ? 1.02 : 1.08;
    this.scene.remove(this.grid);
    this.grid.geometry.dispose();
    const gSize = Math.max(200, Math.ceil(this.boundRadius * 5 / 50) * 50);
    this.grid = new THREE.GridHelper(gSize, 20, dark ? 0x334155 : 0xcbd5e1, dark ? 0x1e293b : 0xe2e8f0);
    this.grid.position.y = -0.25;
    this.grid.material.transparent = true;
    this.grid.material.opacity = dark ? 0.55 : 0.42;
    this.scene.add(this.grid);
    if (this.showDims) this._rebuildDims();
  }

  _disposeCurrent() {
    if (!this.currentGroup) return;
    this.scene.remove(this.currentGroup);
    this.currentGroup.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.userData && o.userData.xrayMat) o.userData.xrayMat.dispose();
    });
    this.currentGroup = null;
    this.animNodes = { rotors: [], floats: [], leds: [] };
  }

  loadNode(nodeId) {
    this._disposeCurrent();
    const grp = buildNode3DModel(nodeId, this.mats);
    this.scene.add(grp);
    this.currentGroup = grp;

    // Ground to Y = 0 & center X/Z at origin
    grp.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(grp);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    grp.position.set(-center.x, -box.min.y, -center.z);
    grp.updateMatrixWorld(true);

    this.boundSize.copy(size);
    this.boundCenter.set(0, size.y * 0.48, 0);
    this.boundRadius = Math.max(16, size.length() * 0.52);

    // Collect animated children
    grp.traverse((o) => {
      if (o.userData.anim === 'rotor') this.animNodes.rotors.push(o);
      if (o.userData.anim === 'float') this.animNodes.floats.push(o);
      if (o.userData.anim === 'led')   this.animNodes.leds.push(o);
    });

    // Fit lights & shadow camera tightly to object scale
    const r = this.boundRadius;
    this.keyLight.position.set(r * 2.2, r * 3.1, r * 2.4);
    this.keyLight.target.position.copy(this.boundCenter);
    this.keyLight.target.updateMatrixWorld();
    const sc = r * 1.9;
    this.keyLight.shadow.camera.left = -sc;
    this.keyLight.shadow.camera.right = sc;
    this.keyLight.shadow.camera.top = sc;
    this.keyLight.shadow.camera.bottom = -sc;
    this.keyLight.shadow.camera.near = Math.max(0.5, r * 0.2);
    this.keyLight.shadow.camera.far = r * 12;
    this.keyLight.shadow.camera.updateProjectionMatrix();
    this.rimLight.position.set(-r * 2.4, r * 1.6, -r * 2.2);

    this.camera.near = Math.max(0.2, r * 0.01);
    this.camera.far = Math.max(4000, r * 35);
    this.camera.updateProjectionMatrix();

    // Refresh grid scale
    this.setTheme(this.isDark);

    // Apply current states
    this.setExplode(this.explodeAmt);
    this.setXray(this.xray);
    this.setCadEdges(this.cadEdges);
    this._rebuildDims();
    this.setViewPreset('iso', false);

    return {
      w: Math.round(size.x),
      h: Math.round(size.y),
      d: Math.round(size.z)
    };
  }

  _rebuildDims() {
    while (this.dimsGroup.children.length) {
      const ch = this.dimsGroup.children.pop();
      if (ch.geometry) ch.geometry.dispose();
      if (ch.material) {
        if (ch.material.map) ch.material.map.dispose();
        ch.material.dispose();
      }
    }
    this.dimsGroup.visible = this.showDims;
    if (!this.showDims) return;

    const { x: w, y: h, z: d } = this.boundSize;
    const boxGeo = new THREE.BoxGeometry(w, h, d);
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(boxGeo),
      new THREE.LineBasicMaterial({ color: this.isDark ? 0x38bdf8 : 0x0284c7, transparent: true, opacity: 0.5 })
    );
    wire.position.set(0, h / 2, 0);
    boxGeo.dispose();
    this.dimsGroup.add(wire);

    const spScale = Math.max(12, this.boundRadius * 0.34);
    const addLabel = (txt, pos) => {
      const sp = makeDimSprite(txt, this.isDark);
      sp.position.set(...pos);
      sp.scale.set(spScale, spScale * (72 / 280), 1);
      this.dimsGroup.add(sp);
    };
    addLabel(`W ${Math.round(w)} mm`, [0, -Math.max(6, this.boundRadius * 0.08), d / 2 + Math.max(6, this.boundRadius * 0.1)]);
    addLabel(`H ${Math.round(h)} mm`, [w / 2 + Math.max(10, this.boundRadius * 0.18), h / 2, 0]);
    addLabel(`D ${Math.round(d)} mm`, [-w / 2 - Math.max(10, this.boundRadius * 0.18), Math.max(6, h * 0.12), 0]);
  }

  setExplode(frac) {
    this.explodeAmt = Math.max(0, Math.min(1, frac));
    if (!this.currentGroup) return;
    this.currentGroup.traverse((o) => {
      if (o.userData.exp && o.userData.origPos) {
        const [ex, ey, ez] = o.userData.exp;
        o.position.set(
          o.userData.origPos.x + ex * this.explodeAmt,
          o.userData.origPos.y + ey * this.explodeAmt,
          o.userData.origPos.z + ez * this.explodeAmt
        );
      }
    });
  }

  setXray(on) {
    this.xray = !!on;
    if (!this.currentGroup) return;
    this.currentGroup.traverse((o) => {
      if (!o.isMesh) return;
      const orig = o.userData.origMat || o.material;
      if (this.xray) {
        if (!o.userData.xrayMat) {
          const xm = orig.clone();
          xm.transparent = true;
          xm.opacity = 0.26;
          xm.depthWrite = false;
          o.userData.xrayMat = xm;
        }
        o.material = o.userData.xrayMat;
        o.castShadow = false;
      } else {
        o.material = orig;
        o.castShadow = !orig.transparent;
      }
    });
  }

  setCadEdges(on) {
    this.cadEdges = !!on;
    if (!this.currentGroup) return;
    this.currentGroup.traverse((o) => {
      if (o.userData && o.userData.isCadEdge) o.visible = this.cadEdges;
    });
  }

  setDimsVisible(on) {
    this.showDims = !!on;
    this._rebuildDims();
  }

  setAnimate(on) {
    this.animateParts = !!on;
  }

  setAutoRotate(on) {
    this.autoRotate = !!on;
    this.controls.autoRotate = this.autoRotate;
    this.controls.autoRotateSpeed = 1.6;
  }

  setViewPreset(preset, smooth = true) {
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const dist = (this.boundRadius / Math.sin(fov / 2)) * 1.18;
    const c = this.boundCenter;
    let dir;
    if (preset === 'front')     dir = new THREE.Vector3(0, 0.08, 1);
    else if (preset === 'side') dir = new THREE.Vector3(1, 0.12, 0.02);
    else if (preset === 'top')  dir = new THREE.Vector3(0, 1, 0.12);
    else if (preset === 'rear') dir = new THREE.Vector3(-0.35, 0.22, -1);
    else                        dir = new THREE.Vector3(0.76, 0.56, 0.92); // 3/4 Studio Iso

    dir.normalize();
    const targetPos = c.clone().addScaledVector(dir, dist);
    if (!smooth) {
      this.camera.position.copy(targetPos);
      this.controls.target.copy(c);
      this.controls.update();
      this.camLerp = null;
    } else {
      this.camLerp = {
        t: 0,
        fromPos: this.camera.position.clone(),
        toPos: targetPos,
        fromTgt: this.controls.target.clone(),
        toTgt: c.clone()
      };
    }
  }

  _tick(now) {
    this._raf = requestAnimationFrame(this._tick);
    const dt = Math.min(0.05, (now - this._prevTime) / 1000);
    this._prevTime = now;

    if (this.camLerp) {
      this.camLerp.t = Math.min(1, this.camLerp.t + dt * 3.4);
      const k = 1 - Math.pow(1 - this.camLerp.t, 3);
      this.camera.position.lerpVectors(this.camLerp.fromPos, this.camLerp.toPos, k);
      this.controls.target.lerpVectors(this.camLerp.fromTgt, this.camLerp.toTgt, k);
      if (this.camLerp.t >= 1) this.camLerp = null;
    }

    if (this.animateParts) {
      const tSec = now * 0.001;
      for (let i = 0; i < this.animNodes.rotors.length; i++) {
        this.animNodes.rotors[i].rotation.y += dt * (i % 2 === 0 ? 3.2 : -2.7);
      }
      for (let i = 0; i < this.animNodes.floats.length; i++) {
        const f = this.animNodes.floats[i];
        f.position.y = f.userData.baseY + Math.sin(tSec * 2.1 + i * 0.8) * 4.5;
      }
      for (let i = 0; i < this.animNodes.leds.length; i++) {
        const m = this.animNodes.leds[i].material;
        if (m && 'emissiveIntensity' in m) {
          m.emissiveIntensity = 0.8 + 0.9 * (0.5 + 0.5 * Math.sin(tSec * 4.5 + i * 0.9));
        }
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._ro.disconnect();
    this._disposeCurrent();
    this.envRT.dispose();
    this.renderer.dispose();
  }
}
