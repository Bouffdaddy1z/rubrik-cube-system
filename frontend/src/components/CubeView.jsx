import {
  forwardRef, useEffect, useImperativeHandle, useRef,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FACELETS, applyMoves } from '@shared/cube-core.js';
import { FACE_COLORS } from '../lib/colors.js';

const SPACING = 1.04;
const NORMALS = {
  U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1],
};

function roundedSquare(size, radius) {
  const h = size / 2;
  const s = new THREE.Shape();
  s.moveTo(-h + radius, -h);
  s.lineTo(h - radius, -h); s.quadraticCurveTo(h, -h, h, -h + radius);
  s.lineTo(h, h - radius); s.quadraticCurveTo(h, h, h - radius, h);
  s.lineTo(-h + radius, h); s.quadraticCurveTo(-h, h, -h, h - radius);
  s.lineTo(-h, -h + radius); s.quadraticCurveTo(-h, -h, -h + radius, -h);
  return new THREE.ShapeGeometry(s, 6);
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);

const CubeView = forwardRef(function CubeView({ initialState, interactive = false, onTurn }, ref) {
  const hostRef = useRef(null);
  const apiRef = useRef(null);
  // the latest props, readable from the event handlers set up once below
  const interactiveRef = useRef(interactive);
  const onTurnRef = useRef(onTurn);
  interactiveRef.current = interactive;
  onTurnRef.current = onTurn;

  useImperativeHandle(ref, () => ({
    setState: (s) => apiRef.current?.setState(s),
    playMove: (m, ms) => (apiRef.current ? apiRef.current.playMove(m, ms) : Promise.resolve(false)),
    setFlipped: (flag, ms) => (apiRef.current ? apiRef.current.setFlipped(flag, ms) : Promise.resolve()),
    resetView: () => apiRef.current?.resetView(),
    getState: () => apiRef.current?.getState(),
  }), []);

  useEffect(() => {
    const host = hostRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', '3D Rubik\'s cube. Drag to rotate.');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const viewDir = new THREE.Vector3(1, 0.9, 1.3).normalize();

    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(4, 7, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xbfd2ff, 0.55);
    fill.position.set(-6, -2, -4);
    scene.add(fill);

    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    const mats = Object.fromEntries(Object.entries(FACE_COLORS).map(([f, c]) => [
      f, new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.0 }),
    ]));
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0d111d, roughness: 0.7 });
    const bodyGeo = new THREE.BoxGeometry(1, 1, 1);
    const stickerGeo = roundedSquare(0.86, 0.12);

    const cubies = new Map();
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      if (x === 0 && y === 0 && z === 0) continue; // eslint-disable-line no-continue
      const g = new THREE.Group();
      g.add(new THREE.Mesh(bodyGeo, bodyMat));
      g.position.set(x * SPACING, y * SPACING, z * SPACING);
      g.userData.home = new THREE.Vector3(x, y, z);
      cubeGroup.add(g);
      cubies.set(`${x},${y},${z}`, g);
    }

    let state = initialState;
    const stickers = FACELETS.map((f, i) => {
      const cubie = cubies.get(f.pos.join(','));
      const mesh = new THREE.Mesh(stickerGeo, mats[state[i]]);
      mesh.userData.facelet = i;
      const n = new THREE.Vector3(...f.normal);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
      mesh.position.copy(n).multiplyScalar(0.502);
      cubie.add(mesh);
      return mesh;
    });

    const render = () => renderer.render(scene, camera);

    const paint = (s) => {
      state = s;
      for (let i = 0; i < 54; i++) stickers[i].material = mats[s[i]];
      renderer.domElement.dataset.state = s; // lets automated tests read the cube
      render();
    };
    renderer.domElement.dataset.state = state;

    // ---- drag a sticker to turn its layer (outer layers only; the middle slices never move) ----
    // Dragging a sticker along the face moves that layer the same way. For a face with outward normal n and
    // a drag along the face direction t, the layer turns about the axis n x t, and which layer it is
    // follows from the sticker's own coordinate along that axis.
    const raycaster = new THREE.Raycaster();
    const AXES = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const FACE_OF = {
      '1,0,0': 'R', '-1,0,0': 'L', '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B',
    };
    const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const toScreen = (v) => {
      const r = renderer.domElement.getBoundingClientRect();
      const p = v.clone().project(camera);
      return { x: r.left + (p.x * 0.5 + 0.5) * r.width, y: r.top + (-p.y * 0.5 + 0.5) * r.height };
    };
    const stickerPoint = (i) => stickers[i].getWorldPosition(new THREE.Vector3());
    renderer.domElement.stickerScreenPosition = (i) => toScreen(stickerPoint(i)); // used by automated tests

    const pickSticker = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(cubeGroup.children, true)[0];
      return hit && hit.object.userData.facelet !== undefined ? hit.object.userData.facelet : null;
    };

    const moveFromDrag = (i, dx, dy) => {
      const { normal: n, pos } = FACELETS[i];
      const p0 = toScreen(stickerPoint(i));
      let best = null;
      AXES.filter((e) => e[0] * n[0] + e[1] * n[1] + e[2] * n[2] === 0).forEach((e) => {
        const world = new THREE.Vector3(...e).applyQuaternion(cubeGroup.quaternion).multiplyScalar(SPACING).add(stickerPoint(i));
        const p1 = toScreen(world);
        [1, -1].forEach((sign) => {
          const score = sign * (dx * (p1.x - p0.x) + dy * (p1.y - p0.y));
          if (!best || score > best.score) best = { score, t: e.map((v) => v * sign) };
        });
      });
      const a = cross3(n, best.t);
      const k = a.findIndex((v) => v !== 0);
      if (pos[k] === 0) return null; // would be a middle slice
      const o = [0, 0, 0];
      o[k] = Math.sign(pos[k]);
      const face = FACE_OF[o.join(',')];
      return a[k] * o[k] > 0 ? `${face}'` : face;
    };

    let drag = null;
    const onDown = (e) => {
      if (!interactiveRef.current || active || !e.isPrimary) return;
      const facelet = pickSticker(e);
      if (facelet === null) return; // empty space: let the view rotate
      e.stopImmediatePropagation(); // a drag that starts on a sticker turns a layer instead of the view
      drag = {
        id: e.pointerId, x: e.clientX, y: e.clientY, facelet,
      };
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) < 14) return;
      const { facelet } = drag;
      drag = null;
      const move = moveFromDrag(facelet, dx, dy);
      if (move) onTurnRef.current?.(move);
    };
    const onUp = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown, true); // before the orbit controls see it
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    const detachTurn = () => {
      el.removeEventListener('pointerdown', onDown, true);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.rotateSpeed = 0.9;
    controls.addEventListener('change', render);

    let distance = 9.6;
    const fit = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      distance = 9.6 * Math.max(1, 1 / camera.aspect);
      const dir = camera.position.lengthSq() > 0 ? camera.position.clone().normalize() : viewDir.clone();
      camera.position.copy(dir.multiplyScalar(distance));
      controls.update();
      render();
    };
    const resetView = () => {
      camera.position.copy(viewDir.clone().multiplyScalar(distance));
      camera.lookAt(0, 0, 0);
      controls.update();
      render();
    };
    camera.position.copy(viewDir.clone().multiplyScalar(distance));
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    fit();

    // ---- layer-turn animation ----
    // the pivot lives inside the cube group, so layer turns stay correct while the whole cube is turned over
    const pivot = new THREE.Group();
    cubeGroup.add(pivot);
    let active = null;

    // ---- turning the whole cube over (half turn about the front-back axis: white to the bottom) ----
    const FLIPPED = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI);
    let flipRaf = 0;
    const setFlipped = (flag, ms = 0) => {
      cancelAnimationFrame(flipRaf);
      const from = cubeGroup.quaternion.clone();
      const to = flag ? FLIPPED.clone() : new THREE.Quaternion();
      if (ms <= 16) { cubeGroup.quaternion.copy(to); render(); return Promise.resolve(); }
      return new Promise((resolve) => {
        const t0 = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / ms);
          cubeGroup.quaternion.slerpQuaternions(from, to, ease(t));
          render();
          if (t < 1) flipRaf = requestAnimationFrame(tick); else resolve();
        };
        flipRaf = requestAnimationFrame(tick);
      });
    };

    const finish = (applied) => {
      if (!active) return;
      const a = active;
      active = null;
      cancelAnimationFrame(a.raf);
      pivot.quaternion.identity();
      a.layer.forEach((c) => cubeGroup.add(c));
      if (applied) paint(applyMoves(state, [a.move])); else render();
      a.resolve(applied);
    };

    const playMove = (move, ms = 420) => new Promise((resolve) => {
      if (active) finish(false);
      const n = new THREE.Vector3(...NORMALS[move[0]]);
      const angle = move.endsWith('2') ? -Math.PI : move.endsWith("'") ? Math.PI / 2 : -Math.PI / 2;
      const layer = [...cubies.values()].filter((c) => c.userData.home.dot(n) === 1);
      layer.forEach((c) => pivot.add(c));
      const t0 = performance.now();
      active = { layer, move, resolve, raf: 0 };
      const tick = (now) => {
        if (!active) return;
        const t = ms <= 16 ? 1 : Math.min(1, (now - t0) / ms);
        pivot.quaternion.setFromAxisAngle(n, angle * ease(t));
        render();
        if (t >= 1) finish(true); else active.raf = requestAnimationFrame(tick);
      };
      active.raf = requestAnimationFrame(tick);
    });

    apiRef.current = {
      setState: (s) => { finish(false); paint(s); },
      playMove,
      setFlipped,
      resetView,
      getState: () => state,
    };
    render();

    return () => {
      finish(false);
      detachTurn();
      cancelAnimationFrame(flipRaf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      bodyGeo.dispose(); stickerGeo.dispose(); bodyMat.dispose();
      Object.values(mats).forEach((m) => m.dispose());
      host.removeChild(renderer.domElement);
      apiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="cube-host" ref={hostRef} />;
});

export default CubeView;
