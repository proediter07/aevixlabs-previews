import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const ANIM_PALETTE = {
  aligner: new THREE.Color('#42cfc4'),
  whiten: new THREE.Color('#eefcf9'),
  veneer: new THREE.Color('#b6f2eb'),
  restore: new THREE.Color('#44c8be'),
  crown: new THREE.Color('#42cfc4'),
  bridge: new THREE.Color('#3abeb3'),
  implant: new THREE.Color('#5be0d4'),
  endo: new THREE.Color('#f09a43'),
  extract: new THREE.Color('#ee6e58'),
  urgent: new THREE.Color('#f28749'),
  hygiene: new THREE.Color('#68d8ce'),
  sweep: new THREE.Color('#68d8ce')
};

const BASE_ENAMEL_COLOR = new THREE.Color('#f5edd9');
const SELECTED_COLOR = new THREE.Color('#ffd36e');
const HOVER_COLOR = new THREE.Color('#8ee8df');

function toFloatGeometry(src) {
  const geo = new THREE.BufferGeometry();
  for (const name of ['position', 'normal']) {
    const attr = src.getAttribute(name);
    if (!attr) continue;
    const arr = new Float32Array(attr.count * 3);
    for (let i = 0; i < attr.count; i++) {
      arr[i * 3] = attr.getX(i);
      arr[i * 3 + 1] = attr.getY(i);
      arr[i * 3 + 2] = attr.getZ(i);
    }
    geo.setAttribute(name, new THREE.BufferAttribute(arr, 3));
  }
  if (src.index) {
    geo.setIndex(src.index.clone());
  }
  return geo;
}

function applyCrownRootVertexShading(geo, toothMeta, fdiNum) {
  const pos = geo.getAttribute('position');
  if (!pos) return;
  const cervical = toothMeta?.cervical;
  const axis = toothMeta?.axis;
  const colors = new Float32Array(pos.count * 3);

  if (!cervical || !axis) {
    for (let i = 0; i < pos.count; i++) {
      colors[i * 3] = 0.98;
      colors[i * 3 + 1] = 0.96;
      colors[i * 3 + 2] = 0.92;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return;
  }

  const heights = new Float32Array(pos.count);
  let crownTop = 0;
  for (let i = 0; i < pos.count; i++) {
    const h =
      (pos.getX(i) - cervical[0]) * axis[0] +
      (pos.getY(i) - cervical[1]) * axis[1] +
      (pos.getZ(i) - cervical[2]) * axis[2];
    heights[i] = h;
    if (h > crownTop) crownTop = h;
  }

  const shade = 1 + (((fdiNum * 17) % 7) - 3) * 0.005;
  for (let i = 0; i < pos.count; i++) {
    const h = heights[i];
    const crown = THREE.MathUtils.smoothstep(h, -0.14, 0.08);
    const tip = THREE.MathUtils.smoothstep(h, crownTop * 0.62, crownTop * 0.92);
    colors[i * 3] = THREE.MathUtils.lerp(0.84, 1.0, crown) * (1 - 0.06 * tip) * shade;
    colors[i * 3 + 1] = THREE.MathUtils.lerp(0.75, 0.985, crown) * (1 - 0.015 * tip) * shade;
    colors[i * 3 + 2] = THREE.MathUtils.lerp(0.64, 0.96, crown) * (1 + 0.035 * tip) * shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function createToothMaterial(toothMeta) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: BASE_ENAMEL_COLOR,
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.18,
    clearcoatRoughness: 0.28,
    specularIntensity: 0.6,
    emissive: new THREE.Color('#000000'),
    emissiveIntensity: 0,
    side: THREE.DoubleSide
  });

  const cervical = toothMeta?.cervical || [0, 0, 0];
  const axis = toothMeta?.axis || [0, 1, 0];
  mat.userData.rootUniforms = {
    uCervical: { value: new THREE.Vector3(cervical[0], cervical[1], cervical[2]) },
    uToothAxis: { value: new THREE.Vector3(axis[0], axis[1], axis[2]) },
    uRootCut: { value: toothMeta?.cervical && toothMeta?.axis ? -0.12 : -100.0 }
  };

  // Keep root tips tucked neatly inside the pink gingiva collar cleanly matching Dental Scope REST cut
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, mat.userData.rootUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'varying vec3 vToothPos;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vToothPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        'uniform vec3 uCervical;\nuniform vec3 uToothAxis;\nuniform float uRootCut;\nvarying vec3 vToothPos;\nvoid main() {\n  if (dot(vToothPos - uCervical, uToothAxis) < uRootCut) discard;'
      );
  };
  mat.customProgramCacheKey = () => 'dld-tooth';
  return mat;
}

function createGingivaMaterial() {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#cc7a80'),
    roughness: 0.56,
    metalness: 0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.38,
    sheen: 0.42,
    sheenColor: new THREE.Color('#e49aa0'),
    specularIntensity: 0.68,
    emissive: new THREE.Color('#240a0e'),
    emissiveIntensity: 0.22,
    side: THREE.DoubleSide
  });

  // Subtle organic mucosal grain so the gingiva muzzle reads naturally without external textures
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'varying vec3 vMuzzlePos;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vMuzzlePos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        `varying vec3 vMuzzlePos;
        float mHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float mNoise(vec3 x) {
          vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(mHash(i), mHash(i + vec3(1,0,0)), f.x), mix(mHash(i + vec3(0,1,0)), mHash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(mHash(i + vec3(0,0,1)), mHash(i + vec3(1,0,1)), f.x), mix(mHash(i + vec3(0,1,1)), mHash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }
        void main() {`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float broad = mNoise(vMuzzlePos * 5.0);
        float fine = mNoise(vMuzzlePos * 34.0);
        diffuseColor.rgb *= 1.0 + 0.18 * (0.7 * (broad - 0.5) + 0.3 * (fine - 0.5));`
      );
  };
  mat.customProgramCacheKey = () => 'dld-gingiva';
  return mat;
}

function buildJawMatrix(jawMotion, opening) {
  if (!jawMotion || opening <= 0.0001) return new THREE.Matrix4();
  const t = Math.max(0, Math.min(1, opening));
  const slide = t * t;
  const [px, py, pz] = jawMotion.pivot;
  const [dx, dy, dz] = jawMotion.translation;
  const angle = jawMotion.rotation * t;
  return new THREE.Matrix4()
    .makeTranslation(px + dx * slide, py + dy * slide, pz + dz * slide)
    .multiply(new THREE.Matrix4().makeRotationX(angle))
    .multiply(new THREE.Matrix4().makeTranslation(-px, -py, -pz));
}

async function initDental3D() {
  const stage = document.getElementById('dental-3d-stage');
  if (!stage) return;

  const loadingEl = document.getElementById('dental-3d-loading');
  const tipEl = document.getElementById('dental-3d-tip');
  const jawBtn = document.getElementById('d3d-jaw-btn');
  const archBtn = document.getElementById('d3d-arch-btn');
  const resetViewBtn = document.getElementById('d3d-reset-view');

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'dental-3d-canvas';
  renderer.domElement.setAttribute(
    'aria-label',
    'Interactive 3D teeth and gums. Drag to rotate, scroll to zoom, tap any tooth.'
  );
  stage.insertBefore(renderer.domElement, stage.firstChild);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.72;
  pmrem.dispose();

  // Studio clinical lighting (derived cleanly for ivory enamel & rose gingiva)
  const hemi = new THREE.HemisphereLight('#ffffff', '#6a5d58', 0.55);
  const key = new THREE.DirectionalLight('#fff8ef', 1.45);
  key.position.set(4, 7, 8);
  const fill = new THREE.DirectionalLight('#d8ecff', 0.5);
  fill.position.set(-7, 2, 5);
  const rim = new THREE.DirectionalLight('#b2ebe5', 0.45);
  rim.position.set(0, 3, -9);
  scene.add(hemi, key, fill, rim);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 120);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.enablePan = false;
  controls.minDistance = 4.2;
  controls.maxDistance = 16.5;
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = Math.PI - 0.35;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.8;

  const root = new THREE.Group();
  const lowerJawGroup = new THREE.Group();
  const upperGroup = new THREE.Group();
  root.add(upperGroup, lowerJawGroup);
  scene.add(root);

  const toothEntries = new Map(); // fdi string -> { fdi, mesh, mat, basePos, isLower }
  const pickMeshes = [];
  let gingivaUpper = null;
  let gingivaLower = null;
  let jawMotion = null;

  // Interactive state
  let hoveredFdi = null;
  let selectedFdi = null;
  let targetSet = new Set();
  let activeAnim = 'sweep';
  let jawOpenTarget = 0.42; // Gentle open smile bite by default so teeth + gums shine
  let jawOpenCur = 0.42;
  let upperOnly = false;
  let needsRender = true;
  let isVisible = true;
  let homeTarget = new THREE.Vector3(0, 0.25, 0.65);
  let homePos = new THREE.Vector3(2.9, 1.35, 7.6);
  let camAnim = null;

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    needsRender = true;
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  function frameHome(smooth = true) {
    const targetEnd = upperOnly
      ? new THREE.Vector3(0, 0.65, 0.75)
      : homeTarget.clone();
    const posEnd = upperOnly
      ? new THREE.Vector3(2.35, 0.2, 6.8)
      : homePos.clone();

    if (!smooth) {
      controls.target.copy(targetEnd);
      camera.position.copy(posEnd);
      controls.update();
      needsRender = true;
      return;
    }

    camAnim = {
      t: 0,
      dur: 0.55,
      fromTarget: controls.target.clone(),
      toTarget: targetEnd,
      fromPos: camera.position.clone(),
      toPos: posEnd
    };
    needsRender = true;
  }

  // Public API for app.js Care Atlas synchronization (defined before load so init state syncs cleanly)
  window.Dental3D = {
    setHighlight({ selected = null, targets = [], anim = 'sweep' } = {}) {
      selectedFdi = selected || null;
      targetSet = new Set(targets || []);
      activeAnim = anim || 'sweep';

      // Auto-open bite when inspecting single lower teeth or molar/occlusal work so they are crystal clear
      if (
        !upperOnly &&
        ((selectedFdi && Number(selectedFdi) >= 30) || ['crown', 'endo', 'restore', 'implant', 'bridge'].includes(activeAnim))
      ) {
        if (jawOpenTarget < 0.45) {
          jawOpenTarget = 0.55;
          if (jawBtn) {
            jawBtn.classList.add('is-active');
            jawBtn.textContent = 'Close Bite';
          }
        }
      }

      needsRender = true;
    },
    frameArch(mode) {
      if (mode === 'upper' && !upperOnly) {
        upperOnly = true;
        lowerJawGroup.visible = false;
        if (archBtn) {
          archBtn.classList.add('is-active');
          archBtn.textContent = 'Full Mouth (32)';
        }
        frameHome(true);
      }
    }
  };

  // Load trimmed Teeth + Gums GLB + tooth axis metadata in parallel
  try {
    await MeshoptDecoder.ready;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    const [metaRes, gltf] = await Promise.all([
      fetch('./assets/models/teeth-meta.json').then((r) => r.json()),
      new Promise((resolve, reject) => loader.load('./assets/models/teeth-gums.glb', resolve, undefined, reject))
    ]);

    jawMotion = metaRes?.jawMotion || null;
    const teethMeta = metaRes?.teeth || {};

    gltf.scene.updateMatrixWorld(true);
    const dentitionBox = new THREE.Box3();

    gltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const key = obj.name || obj.parent?.name || '';
      const geo = toFloatGeometry(obj.geometry);
      if (!obj.matrixWorld.equals(new THREE.Matrix4())) {
        geo.applyMatrix4(obj.matrixWorld);
      }
      if (!geo.getAttribute('normal')) {
        geo.computeVertexNormals();
      }
      geo.computeBoundingBox();
      geo.computeBoundingSphere();

      if (key === 'gingiva-upper' || key === 'gingiva-lower') {
        const mat = createGingivaMaterial();
        const mesh = new THREE.Mesh(geo, mat);
        mesh.name = key;
        if (key === 'gingiva-upper') {
          gingivaUpper = mesh;
          upperGroup.add(mesh);
        } else {
          gingivaLower = mesh;
          lowerJawGroup.add(mesh);
        }
        dentitionBox.union(geo.boundingBox);
      } else {
        const m = /^tooth-(\d\d)$/.exec(key);
        if (!m) return;
        const fdi = m[1];
        const fdiNum = Number(fdi);
        applyCrownRootVertexShading(geo, teethMeta[fdi], fdiNum);
        const mat = createToothMaterial(teethMeta[fdi]);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.name = key;
        mesh.userData.fdi = fdi;

        const isLower = fdiNum >= 30;
        if (isLower) lowerJawGroup.add(mesh);
        else upperGroup.add(mesh);

        toothEntries.set(fdi, { fdi, fdiNum, mesh, mat, isLower });
        pickMeshes.push(mesh);
        dentitionBox.union(geo.boundingBox);
      }
    });

    if (!dentitionBox.isEmpty()) {
      const center = dentitionBox.getCenter(new THREE.Vector3());
      const sphere = dentitionBox.getBoundingSphere(new THREE.Sphere());
      homeTarget.copy(center).add(new THREE.Vector3(0, -0.25, 0.2));
      const dist = sphere.radius * 2.25;
      homePos.copy(homeTarget).add(new THREE.Vector3(dist * 0.36, dist * 0.12, dist * 0.92));
      frameHome(false);
    }

    // Apply initial jaw posture immediately
    lowerJawGroup.matrixAutoUpdate = false;
    lowerJawGroup.matrix.copy(buildJawMatrix(jawMotion, jawOpenCur));
    lowerJawGroup.matrixWorldNeedsUpdate = true;

    // Pull pending highlight state from app.js if any service was preselected
    if (window.DentalAtlas?.getCurrentHighlight) {
      const initHi = window.DentalAtlas.getCurrentHighlight();
      if (initHi) window.Dental3D.setHighlight(initHi);
    }

    renderer.render(scene, camera);
    if (loadingEl) {
      loadingEl.classList.add('is-hidden');
    }
  } catch (err) {
    console.error('3D Dental scope load error:', err);
    if (loadingEl) {
      loadingEl.textContent = '3D view unavailable on this browser.';
    }
    return;
  }

  // Pointer picking (distinguish clean clicks from drag-to-orbit)
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let pointerDown = null;

  function pickTooth(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const activePickables = upperOnly
      ? pickMeshes.filter((m) => Number(m.userData.fdi) < 30)
      : pickMeshes;
    const hits = raycaster.intersectObjects(activePickables, false);
    return hits.length ? hits[0].object.userData.fdi : null;
  }

  function showTip(fdi, clientX, clientY) {
    if (!tipEl || !fdi) {
      if (tipEl) tipEl.hidden = true;
      return;
    }
    const label = window.DentalAtlas?.getHoverLabel
      ? window.DentalAtlas.getHoverLabel(fdi)
      : `Tooth #${fdi}`;
    tipEl.textContent = label;
    const rect = stage.getBoundingClientRect();
    const x = Math.min(rect.width - 140, Math.max(12, clientX - rect.left + 12));
    const y = Math.max(44, clientY - rect.top - 16);
    tipEl.style.left = `${x}px`;
    tipEl.style.top = `${y}px`;
    tipEl.hidden = false;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDown = { x: e.clientX, y: e.clientY, t: performance.now() };
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (pointerDown && e.buttons) {
      if (tipEl) tipEl.hidden = true;
      return;
    }
    const fdi = pickTooth(e.clientX, e.clientY);
    if (fdi !== hoveredFdi) {
      hoveredFdi = fdi;
      renderer.domElement.style.cursor = fdi ? 'pointer' : 'grab';
      needsRender = true;
    }
    if (fdi) {
      showTip(fdi, e.clientX, e.clientY);
    } else if (tipEl) {
      tipEl.hidden = true;
    }
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    hoveredFdi = null;
    if (tipEl) tipEl.hidden = true;
    needsRender = true;
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - pointerDown.x;
    const dy = e.clientY - pointerDown.y;
    const dt = performance.now() - pointerDown.t;
    pointerDown = null;

    if (dx * dx + dy * dy <= 36 && dt < 450) {
      const fdi = pickTooth(e.clientX, e.clientY);
      if (fdi) {
        if (window.DentalAtlas?.onToothClick) {
          window.DentalAtlas.onToothClick(fdi);
        } else {
          selectedFdi = selectedFdi === fdi ? null : fdi;
          needsRender = true;
        }
      }
    }
  });

  // UI Toolbar buttons
  if (jawBtn) {
    jawBtn.addEventListener('click', () => {
      if (upperOnly) {
        upperOnly = false;
        lowerJawGroup.visible = true;
        if (archBtn) archBtn.classList.remove('is-active');
      }
      jawOpenTarget = jawOpenTarget > 0.2 ? 0 : 0.72;
      jawBtn.classList.toggle('is-active', jawOpenTarget > 0.2);
      jawBtn.textContent = jawOpenTarget > 0.2 ? 'Close Bite' : 'Open Mouth';
      needsRender = true;
    });
  }

  if (archBtn) {
    archBtn.addEventListener('click', () => {
      upperOnly = !upperOnly;
      lowerJawGroup.visible = !upperOnly;
      archBtn.classList.toggle('is-active', upperOnly);
      archBtn.textContent = upperOnly ? 'Full Mouth (32)' : 'Upper Arch Only';
      frameHome(true);
      needsRender = true;
    });
  }

  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', () => {
      frameHome(true);
    });
  }

  // Visibility observer so idle GPU stays cool when scrolled away
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) needsRender = true;
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  // Animation loop
  let prevTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    if (!isVisible || document.hidden) return;

    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;
    const timeSec = now * 0.001;

    // Smooth jaw hinge animation
    if (Math.abs(jawOpenCur - jawOpenTarget) > 0.001) {
      jawOpenCur += (jawOpenTarget - jawOpenCur) * Math.min(1, dt * 8);
      if (Math.abs(jawOpenCur - jawOpenTarget) <= 0.001) jawOpenCur = jawOpenTarget;
      lowerJawGroup.matrix.copy(buildJawMatrix(jawMotion, jawOpenCur));
      lowerJawGroup.matrixWorldNeedsUpdate = true;
      needsRender = true;
    }

    // Smooth camera preset animation
    if (camAnim) {
      camAnim.t += dt;
      const k = Math.min(1, camAnim.t / camAnim.dur);
      const ease = 1 - Math.pow(1 - k, 3);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, ease);
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, ease);
      if (k >= 1) camAnim = null;
      needsRender = true;
    }

    if (controls.update()) needsRender = true;

    // Animate 3D tooth highlights & service waves directly on tooth materials
    const palColor = ANIM_PALETTE[activeAnim] || ANIM_PALETTE.sweep;
    const hasActiveAnim = Boolean(selectedFdi) || targetSet.size > 0;

    toothEntries.forEach(({ fdi, fdiNum, mat }) => {
      const isSelected = selectedFdi === fdi;
      const isTarget = !isSelected && targetSet.has(fdi);
      const isHovered = hoveredFdi === fdi;

      const phase = (fdiNum % 10) * 0.45;
      const wave = 0.5 + 0.5 * Math.sin(timeSec * 3.2 - phase);

      let targetIntensity = 0;
      let targetEmissive = BASE_ENAMEL_COLOR;
      let targetTint = BASE_ENAMEL_COLOR;

      if (isSelected) {
        targetIntensity = 0.62 + 0.25 * wave;
        targetEmissive = SELECTED_COLOR;
        targetTint = new THREE.Color('#fff5d6');
      } else if (isTarget) {
        if (activeAnim === 'whiten' || activeAnim === 'veneer') {
          targetIntensity = 0.34 + 0.28 * wave;
          targetEmissive = palColor;
          targetTint = new THREE.Color('#ffffff');
        } else if (activeAnim === 'endo' || activeAnim === 'urgent' || activeAnim === 'extract') {
          targetIntensity = 0.48 + 0.38 * (0.5 + 0.5 * Math.sin(timeSec * 5.0));
          targetEmissive = palColor;
          targetTint = new THREE.Color('#ffe2c4');
        } else {
          targetIntensity = 0.32 + 0.24 * wave;
          targetEmissive = palColor;
          targetTint = new THREE.Color('#daf7f4');
        }
      } else if (isHovered) {
        targetIntensity = 0.36;
        targetEmissive = HOVER_COLOR;
        targetTint = new THREE.Color('#e8faf8');
      }

      mat.emissive.lerp(targetEmissive, Math.min(1, dt * 10));
      mat.emissiveIntensity += (targetIntensity - mat.emissiveIntensity) * Math.min(1, dt * 10);
      mat.color.lerp(targetTint, Math.min(1, dt * 10));
    });

    // Periodontal / hygiene glow subtly brightens the gingiva rim
    if (gingivaUpper && gingivaLower) {
      const gumBoost = activeAnim === 'hygiene' ? 0.38 + 0.14 * (0.5 + 0.5 * Math.sin(timeSec * 2.5)) : 0.2;
      const gumEmissive = activeAnim === 'hygiene' ? new THREE.Color('#345e5b') : new THREE.Color('#240a0e');
      gingivaUpper.material.emissive.lerp(gumEmissive, Math.min(1, dt * 6));
      gingivaUpper.material.emissiveIntensity += (gumBoost - gingivaUpper.material.emissiveIntensity) * Math.min(1, dt * 6);
      gingivaLower.material.emissive.copy(gingivaUpper.material.emissive);
      gingivaLower.material.emissiveIntensity = gingivaUpper.material.emissiveIntensity;
    }

    if (hasActiveAnim || hoveredFdi || needsRender) {
      renderer.render(scene, camera);
      needsRender = false;
    }
  }

  requestAnimationFrame(animate);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDental3D);
} else {
  initDental3D();
}
