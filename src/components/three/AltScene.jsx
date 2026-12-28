import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AltScene({ type, progress }) {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const world = new THREE.Group();
    scene.add(world, new THREE.HemisphereLight(0xfff9f0, 0x7c2d12, 2));
    const light = new THREE.DirectionalLight(0xf97316, 3);
    light.position.set(4, 5, 6);
    scene.add(light);

    const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.4 });
    const add = (geo, color, parent = world) => {
      const mesh = new THREE.Mesh(geo, mat(color));
      parent.add(mesh);
      return mesh;
    };

    const count = window.innerWidth < 768 ? 200 : 600;
    const pos = new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 16);
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf97316, size: 0.035 }));
    scene.add(dust);

    let core, nodes = [], lines;
    if (type === "hero") {
      core = add(new THREE.TorusKnotGeometry(1, 0.32, 160, 24), 0xf97316);
      const shapes = [new THREE.OctahedronGeometry(0.3), new THREE.BoxGeometry(0.4, 0.4, 0.4), new THREE.TorusGeometry(0.28, 0.09, 16, 40)];
      for (let i = 0; i < 9; i++) {
        const m = add(shapes[i % 3], i % 2 ? 0x22231d : 0xfdba74);
        const a = (i / 9) * Math.PI * 2;
        m.position.set(Math.cos(a) * 2.8, Math.sin(a) * 1.8, Math.sin(a * 3));
        nodes.push(m);
      }
      world.position.y = 0.5;
    }
    if (type === "morph") {
      core = add(new THREE.IcosahedronGeometry(1.4, 0), 0xf97316);
      const base = new THREE.IcosahedronGeometry(2.4, 0);
      const p = base.attributes.position;
      const seen = new Map();
      for (let i = 0; i < p.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i);
        seen.set(v.toArray().map((n) => n.toFixed(2)).join(), v);
      }
      seen.forEach((v) => {
        const m = add(new THREE.DodecahedronGeometry(0.18), 0xfdba74);
        m.userData.target = v;
        nodes.push(m);
      });
      lines = new THREE.LineSegments(new THREE.EdgesGeometry(base), new THREE.LineBasicMaterial({ color: 0xf97316, transparent: true }));
      world.add(lines);
      base.dispose();
    }

    const mouse = { x: 0, y: 0 };
    const move = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move);

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / (h || 1);
      camera.position.z = camera.aspect < 1 ? 11 : 7;
      camera.updateProjectionMatrix();
    });
    resize.observe(el);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const render = (time) => {
      const t = still ? 0 : time * 0.001;
    //   const s = progress?.current.v ?? 0;
      const s = still ? (type === "morph" ? 1 : 0) : (1 - Math.cos(t * 0.8)) / 2;
      dust.rotation.y = t * 0.03;
      world.rotation.y += (mouse.x * 0.6 + s * 3 - world.rotation.y) * 0.06;
      world.rotation.x += (mouse.y * 0.4 - world.rotation.x) * 0.06;
      if (core) core.rotation.set(t * 0.2, t * 0.3 + s * 4, 0);
      if (type === "hero") {
        core.scale.setScalar(1 - s * 0.4);
        nodes.forEach((m, i) => m.rotation.set(t + i, t * 0.5, 0));
      }
      if (type === "morph") {
        core.scale.setScalar(Math.max(0.3, 1 - s));
        nodes.forEach((m) => m.position.copy(m.userData.target).multiplyScalar(s));
        lines.scale.setScalar(Math.max(0.01, s));
        lines.material.opacity = s;
      }
      renderer.render(scene, camera);
    };
    const view = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? render : null));
    view.observe(el);

    return () => {
      renderer.setAnimationLoop(null);
      view.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [type, progress]);

  return <div ref={host} aria-hidden className="pointer-events-none absolute inset-0" />;
}