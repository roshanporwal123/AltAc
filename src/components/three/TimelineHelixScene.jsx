import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  applyRoomEnvironment,
  createFrameScheduler,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  prefersReducedMotion,
} from '../../three/webglUtils.js';

export default function TimelineHelixScene({ activeStep }) {
  const mountRef = useRef(null);
  const activeStepRef = useRef(activeStep);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reduced = prefersReducedMotion();

    let width = container.clientWidth || 440;
    let height = container.clientHeight || 440;

    let renderer;
    try {
      renderer = createStudioRenderer(width, height, isSoftwareGl, true);
    } catch {
      setFallback(true);
      return;
    }

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f172a, 0.048);
    const envTexture = applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.6, 8.6);

    // Glowing dark-navy lighting for the How It Works timeline stage
    const hemi = new THREE.HemisphereLight(0x9ac8ff, 0x172554, 1.0);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x62c9f5, 2.2);
    rim.position.set(-5, -3, 3);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    const nodePoints = [];
    for (let i = 0; i < 6; i++) {
      const y = 3.0 - i * 1.2;
      const x = Math.sin(i * 1.15) * 1.15;
      const z = Math.cos(i * 0.95) * 0.65;
      nodePoints.push(new THREE.Vector3(x, y, z));
    }

    const spineCurve = new THREE.CatmullRomCurve3(nodePoints);
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x315fea,
      emissive: 0x315fea,
      emissiveIntensity: 0.95,
      metalness: 0.65,
      roughness: 0.22,
    });
    group.add(new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 80, 0.036, 12, false), spineMat));

    const guidePoints = nodePoints.map(
      (p, idx) => new THREE.Vector3(-p.x * 0.72, p.y, -p.z * 0.72 + (idx % 2 === 0 ? 0.25 : -0.25)),
    );
    const guideCurve = new THREE.CatmullRomCurve3(guidePoints);
    const guideMesh = new THREE.Mesh(
      new THREE.TubeGeometry(guideCurve, 80, 0.015, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0xb8a9ff,
        emissive: 0x7357e8,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.7,
      }),
    );
    group.add(guideMesh);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe8f0ff,
      metalness: 0.92,
      roughness: 0.16,
    });

    const nodeGroups = [];
    const nodeCoreMats = [];

    nodePoints.forEach((pt, idx) => {
      const ng = new THREE.Group();
      ng.position.copy(pt);

      const coreMat = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0x62c9f5 : 0x315fea,
        emissive: idx === 0 ? 0x62c9f5 : 0x315fea,
        emissiveIntensity: idx === 0 ? 1.8 : 0.45,
        roughness: 0.18,
        metalness: 0.35,
      });
      nodeCoreMats.push(coreMat);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), coreMat);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.024, 12, 48), silverMat);
      collar.rotation.x = Math.PI * 0.38;
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.54, 0.012, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x62c9f5, transparent: true, opacity: 0.52 }),
      );
      halo.rotation.y = Math.PI * 0.28;

      ng.add(core, collar, halo);
      group.add(ng);
      nodeGroups.push(ng);
    });

    const pulseOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x62c9f5 }),
    );
    group.add(pulseOrb);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const scheduler = createFrameScheduler(renderer, scene, camera, isSoftwareGl);
    let smoothProgress = 0;

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 440;
      height = container.clientHeight || 440;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (reduced) scheduler.drawOnce();
    };

    const animateFrame = (delta, elapsed) => {
      const targetIdx = THREE.MathUtils.clamp(activeStepRef.current, 0, 5);
      const targetT = targetIdx / 5;
      smoothProgress = THREE.MathUtils.damp(smoothProgress, targetT, 3.6, delta);

      pulseOrb.position.copy(spineCurve.getPointAt(smoothProgress));
      group.rotation.y = Math.sin(elapsed * 0.25) * 0.24 + (smoothProgress - 0.5) * 0.42;

      nodeGroups.forEach((ng, idx) => {
        const isActive = idx === targetIdx;
        const targetScale = isActive ? 1.32 : 0.9;
        ng.scale.setScalar(THREE.MathUtils.damp(ng.scale.x, targetScale, 5.5, delta));
        ng.rotation.y = elapsed * (isActive ? 0.85 : 0.28) + idx;
        ng.children[1].rotation.z = elapsed * 0.45 * (idx % 2 === 0 ? 1 : -1);

        const mat = nodeCoreMats[idx];
        const targetIntensity = isActive ? 2.0 : idx < targetIdx ? 0.95 : 0.35;
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, targetIntensity, 4.5, delta);
        if (isActive) {
          mat.color.setHex(0x62c9f5);
          mat.emissive.setHex(0x62c9f5);
        } else if (idx < targetIdx) {
          mat.color.setHex(0xb8a9ff);
          mat.emissive.setHex(0x7357e8);
        } else {
          mat.color.setHex(0x315fea);
          mat.emissive.setHex(0x315fea);
        }
      });

      const targetCamY = THREE.MathUtils.lerp(1.4, -1.4, smoothProgress);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 2.5, delta);
      camera.lookAt(0, targetCamY * 0.65, 0);
    };

    const onContextLost = (e) => {
      e.preventDefault();
      scheduler.stop();
    };
    const onContextRestored = () => {
      if (!reduced) scheduler.start(animateFrame);
      else scheduler.drawOnce();
    };

    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    if (reduced) {
      animateFrame(0.016, 0.5);
      scheduler.drawOnce();
    } else {
      scheduler.start(animateFrame);
    }

    return () => {
      scheduler.stop();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeSceneResources(scene, renderer, envTexture);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(49,95,234,0.34),rgba(23,37,84,0.9)_65%)]"
      />
    );
  }

  return <div ref={mountRef} className="w-full h-full relative" aria-label="Interactive 3D 6-step learning journey timeline" />;
}
