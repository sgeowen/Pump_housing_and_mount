import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { state, sim, routingData, camLerp, ctx } from './state/appState.js';
import { createMaterials } from './three/materials.js';
import { applyCameraPreset } from './three/camera.js';
import { buildEnclosure } from './scene/enclosure.js';
import { rebuildAll } from './scene/rebuild.js';
import { stepFlowSim } from './simulation/hydraulics.js';
import { buildDrawingSvg, generateDxfForSheet, generateCutListCsv } from './drawings/drawingsStudio.js';
import { rebuildUnitTracerButtons, bindUI } from './ui/controls.js';

function setupPostProcessing() {
  try {
    const gl = ctx.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
    const isSoft = /SwiftShader|llvmpipe|Software|Basic Render/i.test(gpuName);
    if (isSoft) {
      state.postFxOn = false;
      const cb = document.getElementById('chk-postfx');
      if (cb) cb.checked = false;
    }

    ctx.composer = new EffectComposer(ctx.renderer);
    ctx.composer.addPass(new RenderPass(ctx.scene, ctx.camera));

    ctx.gtaoPass = new GTAOPass(ctx.scene, ctx.camera, window.innerWidth, window.innerHeight);
    ctx.gtaoPass.output = GTAOPass.OUTPUT.Default;
    ctx.gtaoPass.updateGtaoMaterial({ radius: 20.0, distanceExponent: 1.8, thickness: 14.0, scale: 1.0, samples: 8 });
    ctx.composer.addPass(ctx.gtaoPass);

    ctx.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.16, 0.40, 0.92);
    ctx.composer.addPass(ctx.bloomPass);
    ctx.composer.addPass(new OutputPass());
    ctx.postFxSupported = true;
  } catch (err) {
    console.warn('Post-processing fallback to direct render:', err);
    ctx.composer = null;
    ctx.postFxSupported = false;
  }
}

function init() {
  const container = document.getElementById('viewport');
  ctx.scene = new THREE.Scene();
  ctx.scene.background = new THREE.Color(0x070b13);

  ctx.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 2, 4200);
  ctx.camera.position.set(270, 295, 625);

  ctx.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  ctx.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  ctx.renderer.setSize(window.innerWidth, window.innerHeight);
  ctx.renderer.shadowMap.enabled = true;
  ctx.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  ctx.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  ctx.renderer.toneMappingExposure = 1.08;
  ctx.renderer.outputColorSpace = THREE.SRGBColorSpace;
  ctx.renderer.localClippingEnabled = true;
  container.appendChild(ctx.renderer.domElement);

  // Clipping planes (X, Y, Z)
  ctx.clipPlanes = [
    new THREE.Plane(new THREE.Vector3(-1, 0, 0), state.clipX),
    new THREE.Plane(new THREE.Vector3(0, -1, 0), state.clipY),
    new THREE.Plane(new THREE.Vector3(0, 0, -1), state.clipZ)
  ];

  // Rich PBR Studio IBL via Three.js RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(ctx.renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  ctx.scene.environment = envTex;
  pmrem.dispose();

  ctx.controls = new OrbitControls(ctx.camera, ctx.renderer.domElement);
  ctx.controls.target.set(0, 240, 85);
  ctx.controls.enableDamping = true;
  ctx.controls.dampingFactor = 0.07;
  ctx.controls.minDistance = 40;
  ctx.controls.maxDistance = 1800;
  ctx.controls.addEventListener('start', () => { camLerp.active = false; });

  // Studio Lighting with Calibrated Full-Cabinet 2K Shadow Frustum
  ctx.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.68));
  ctx.keyLight = new THREE.DirectionalLight(0xfffbeb, 1.55);
  ctx.keyLight.position.set(320, 560, 440);
  ctx.keyLight.castShadow = true;
  ctx.keyLight.shadow.mapSize.width = 2048;
  ctx.keyLight.shadow.mapSize.height = 2048;
  ctx.keyLight.shadow.camera.near = 100;
  ctx.keyLight.shadow.camera.far = 1500;
  ctx.keyLight.shadow.camera.left = -380;
  ctx.keyLight.shadow.camera.right = 380;
  ctx.keyLight.shadow.camera.top = 420;
  ctx.keyLight.shadow.camera.bottom = -340;
  ctx.keyLight.shadow.bias = -0.0004;
  ctx.keyLight.shadow.normalBias = 0.8;
  ctx.scene.add(ctx.keyLight);

  const fill = new THREE.DirectionalLight(0x93c5fd, 0.55);
  fill.position.set(-340, 240, 210);
  ctx.scene.add(fill);

  const rim = new THREE.DirectionalLight(0xfef08a, 0.45);
  rim.position.set(0, 280, -360);
  ctx.scene.add(rim);

  const grid = new THREE.GridHelper(960, 48, 0x334155, 0x131c2e);
  grid.position.set(0, -52, 80);
  ctx.scene.add(grid);

  // Soft Shadow-Catcher Floor Plane under Grid
  ctx.groundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(960, 960),
    new THREE.ShadowMaterial({ opacity: 0.34 })
  );
  ctx.groundPlane.rotation.x = -Math.PI / 2;
  ctx.groundPlane.position.set(0, -52.2, 80);
  ctx.groundPlane.receiveShadow = true;
  ctx.scene.add(ctx.groundPlane);

  ctx.mats = createMaterials();

  ctx.groups.enclosure = new THREE.Group();
  ctx.groups.backplate = new THREE.Group();
  ctx.groups.dinRails = new THREE.Group();
  ctx.groups.pumpShelf = new THREE.Group();
  ctx.groups.pvcStack = new THREE.Group();
  ctx.groups.rail3Clips = new THREE.Group();
  ctx.groups.glandBulkhead = new THREE.Group();
  ctx.groups.fluidLoom = new THREE.Group();
  ctx.groups.piping = new THREE.Group();
  ctx.groups.pulses = new THREE.Group();
  ctx.groups.wiring = new THREE.Group();
  ctx.groups.wallTool = new THREE.Group();
  ctx.groups.ratchetGhost = new THREE.Group();
  ctx.groups.clash = new THREE.Group();
  ctx.groups.wallMount = new THREE.Group();

  ctx.groups.dims = new THREE.Group();
  ctx.groups.dimCabinet = new THREE.Group();
  ctx.groups.dimRails = new THREE.Group();
  ctx.groups.dimDecks = new THREE.Group();
  ctx.groups.dimPvc = new THREE.Group();
  ctx.groups.dimPumps = new THREE.Group();
  ctx.groups.dims.add(ctx.groups.dimCabinet, ctx.groups.dimRails, ctx.groups.dimDecks, ctx.groups.dimPvc, ctx.groups.dimPumps);

  ctx.groups.beacon = new THREE.Group();
  ctx.groups.beacon.visible = false;
  const bRing = new THREE.Mesh(new THREE.TorusGeometry(14, 1.4, 10, 32), new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false }));
  bRing.renderOrder = 1000;
  ctx.groups.beacon.add(bRing);

  ctx.scene.add(
    ctx.groups.enclosure, ctx.groups.backplate, ctx.groups.dinRails, ctx.groups.pumpShelf, ctx.groups.pvcStack,
    ctx.groups.rail3Clips, ctx.groups.glandBulkhead, ctx.groups.fluidLoom, ctx.groups.piping, ctx.groups.pulses,
    ctx.groups.wiring, ctx.groups.wallTool, ctx.groups.ratchetGhost, ctx.groups.clash, ctx.groups.dims, ctx.groups.beacon,
    ctx.groups.wallMount
  );

  buildEnclosure();
  rebuildUnitTracerButtons();
  rebuildAll();
  bindUI();
  setupPostProcessing();

  // Expose clean read-only inspection & verification handle
  window.__CAD_PRO__ = {
    getState: () => ({ ...state }),
    getRoutingData: () => ({
      arch: state.routeArch,
      tubingType: state.tubingType,
      totalInternalMm: routingData.totalInternalMm,
      totalExternalMm: routingData.totalExternalMm,
      fittings: { ...routingData.fittings },
      clashCount: routingData.clashes.length,
      clashes: routingData.clashes.map((c) => ({ a: c.a, b: c.b, overlapMm: c.overlapMm, pos: c.pos.toArray() })),
      minClearanceMm: routingData.minClearanceMm
    }),
    getSimSnapshot: () => ({
      mode: sim.mode,
      pwm: sim.pwm,
      fluidKey: sim.fluidKey,
      units: sim.units.map((u) => ({ ...u }))
    }),
    setArch: (arch) => {
      const btn = document.querySelector(`.arch-btn[data-arch="${arch}"]`);
      if (btn) btn.click();
    },
    setCamera: (preset) => {
      applyCameraPreset(preset);
      ctx.camera.position.copy(camLerp.endPos);
      ctx.controls.target.copy(camLerp.endTarget);
      camLerp.active = false;
      ctx.controls.update();
    },
    buildDrawingSvg,
    generateDxfForSheet,
    generateCutListCsv,
    stepSimSeconds: (sec) => {
      const steps = Math.max(1, Math.ceil(sec / 0.05));
      for (let i = 0; i < steps; i++) stepFlowSim(sec / steps);
    }
  };

  window.addEventListener('resize', () => {
    ctx.camera.aspect = window.innerWidth / window.innerHeight;
    ctx.camera.updateProjectionMatrix();
    ctx.renderer.setSize(window.innerWidth, window.innerHeight);
    if (ctx.composer) ctx.composer.setSize(window.innerWidth, window.innerHeight);
  });
}

const clock = new THREE.Clock();
let animT = 0;
const vRight = new THREE.Vector3(), vUp = new THREE.Vector3(), vFwd = new THREE.Vector3(), vPan = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  animT += dt;

  if (camLerp.active) {
    camLerp.t = Math.min(1, camLerp.t + 0.055);
    const ease = 1 - Math.pow(1 - camLerp.t, 3);
    ctx.camera.position.lerpVectors(camLerp.startPos, camLerp.endPos, ease);
    ctx.controls.target.lerpVectors(camLerp.startTarget, camLerp.endTarget, ease);
    if (camLerp.t >= 1) camLerp.active = false;
  }

  if (ctx.keysPressed.size > 0) {
    const boost = (ctx.keysPressed.has('ShiftLeft') || ctx.keysPressed.has('ShiftRight')) ? 3.0 : 1.0;
    const spd = 240.0 * boost * dt;
    vPan.set(0, 0, 0);
    vRight.setFromMatrixColumn(ctx.camera.matrixWorld, 0).normalize();
    vUp.setFromMatrixColumn(ctx.camera.matrixWorld, 1).normalize();
    if (ctx.keysPressed.has('KeyD')) vPan.addScaledVector(vRight, spd);
    if (ctx.keysPressed.has('KeyA')) vPan.addScaledVector(vRight, -spd);
    if (ctx.keysPressed.has('KeyW')) vPan.addScaledVector(vUp, spd);
    if (ctx.keysPressed.has('KeyS')) vPan.addScaledVector(vUp, -spd);
    if (vPan.lengthSq() > 0) { ctx.camera.position.add(vPan); ctx.controls.target.add(vPan); }
    const zIn = ctx.keysPressed.has('KeyE'), zOut = ctx.keysPressed.has('KeyQ');
    if (zIn !== zOut) {
      vFwd.subVectors(ctx.controls.target, ctx.camera.position);
      const dist = vFwd.length();
      if (dist > 1) {
        vFwd.divideScalar(dist);
        const nextD = THREE.MathUtils.clamp(dist - spd * 1.4 * (zIn ? 1 : -1), ctx.controls.minDistance, ctx.controls.maxDistance);
        ctx.camera.position.copy(ctx.controls.target).addScaledVector(vFwd, -nextD);
      }
    }
  }

  // Advance 1D Hydraulic Simulation & Dynamic DN25 Wells
  stepFlowSim(dt);

  // Physics-driven peristaltic rotor RPM
  for (let i = 0; i < ctx.pumpRotors.length; i++) {
    const pr = ctx.pumpRotors[i];
    const su = sim.units[pr.unitIdx];
    const q = pr.role === 'IN' ? su.qInMlMin : su.qOutMlMin;
    const omega = (q / 85.0) * 6.5; // rad/s proportional to flow rate
    pr.mesh.rotation.y += dt * omega;
  }

  // Physics-driven flow pulses traveling along curves at true scaled velocity
  if (state.showPulses) {
    for (const tr of ctx.flowTracks) {
      const su = sim.units[tr.unitIdx];
      if (!su) continue;
      const isIn = tr.role === 'IN' || tr.role === 'EXT_IN';
      const vel = isIn ? su.velInMs : su.velOutMs;
      const active = vel > 0.004;
      const du = (vel * 1000.0 * dt * 0.65) / Math.max(20.0, tr.lenMm);
      for (const b of tr.beads) {
        b.mesh.visible = active;
        if (active) {
          b.u = (b.u + du) % 1.0;
          b.mesh.position.copy(tr.curve.getPointAt(b.u));
        }
      }
    }
  }

  if (ctx.groups.beacon && ctx.groups.beacon.visible) {
    ctx.beaconTimer -= dt;
    if (ctx.beaconTimer <= 0) ctx.groups.beacon.visible = false;
    else {
      ctx.groups.beacon.lookAt(ctx.camera.position);
      ctx.groups.beacon.scale.setScalar(1.0 + Math.sin(animT * 9) * 0.16);
    }
  }

  ctx.controls.update();
  if (state.postFxOn && ctx.postFxSupported && ctx.composer) {
    ctx.composer.render();
  } else {
    ctx.renderer.render(ctx.scene, ctx.camera);
  }
}

function bootApp() {
  if (window.__CAD_PRO__) return;
  try {
    init();
    animate();
  } catch (err) {
    console.error('CAD Pro Init Error:', err);
    document.getElementById('error-msg').textContent = err.message || 'Failed to initialize 3D WebGL viewport.';
    document.getElementById('error-modal').classList.remove('hidden');
  }
}
if (document.readyState === 'complete') bootApp();
else window.addEventListener('load', bootApp);
