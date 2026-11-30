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

const CubeView = forwardRef(function CubeView({ initialState }, ref) {
  const hostRef = useRef(null);
  const apiRef = useRef(null);

  useImperativeHandle(ref, () => ({
    setState: (s) => apiRef.current?.setState(s),
    playMove: (m, ms) => (apiRef.current ? apiRef.current.playMove(m, ms) : Promise.resolve(false)),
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
      render();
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
    const pivot = new THREE.Group();
    scene.add(pivot);
    let active = null;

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
      resetView,
      getState: () => state,
    };
    render();

    return () => {
      finish(false);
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
