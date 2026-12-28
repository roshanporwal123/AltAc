import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  applyRoomEnvironment,
  createFrameScheduler,
  createRadialGlowTexture,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  prefersReducedMotion,
} from '../../three/webglUtils.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export default function HeroOrbScene() {
  const mountRef = useRef(null);
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reduced = prefersReducedMotion();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = createStudioRenderer(width, height, isSoftwareGl, true);
    } catch {
      setFallback(true);
      return;
    }

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0f5ff, 0.025);
    const envTexture = applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 9.4);

    // Rich studio lighting contrasting Midnight/Royal Blue sphere against White/Light Blue backdrop
    const hemiLight = new THREE.HemisphereLight(0xf8faff, 0xd8e4ff, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const skyRim = new THREE.DirectionalLight(0x62c9f5, 2.1);
    skyRim.position.set(-7, 3, -3);
    scene.add(skyRim);

    const violetFill = new THREE.PointLight(0x7357e8, 14, 24, 1.3);
    violetFill.position.set(3.5, -2.5, 4.5);
    scene.add(violetFill);

    const worldGroup = new THREE.Group();
    const updateHeroOffset = () => {
      const w = container.clientWidth || window.innerWidth;
      if (w >= 1024) {
        worldGroup.position.set(2.35, -0.04, 0);
        worldGroup.scale.setScalar(1.0);
      } else if (w >= 640) {
        worldGroup.position.set(0.95, -0.15, -1.2);
        worldGroup.scale.setScalar(0.84);
      } else {
        worldGroup.position.set(0, 0.55, -2.35);
        worldGroup.scale.setScalar(0.68);
      }
    };
    updateHeroOffset();
    scene.add(worldGroup);

    // Rich architectural materials matching exact user palette
    const midnightNavyMat = new THREE.MeshStandardMaterial({
      color: 0x172554,
      metalness: 0.45,
      roughness: 0.34,
    });

    const brushedPlatinumMat = new THREE.MeshStandardMaterial({
      color: 0xdce6fa,
      metalness: 0.9,
      roughness: 0.18,
    });

    const royalBlueGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x315fea,
      metalness: 0.12,
      roughness: 0.08,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: false,
    });

    const skyGlowMat = new THREE.MeshStandardMaterial({
      color: 0x62c9f5,
      emissive: 0x62c9f5,
      emissiveIntensity: 0.9,
      roughness: 0.18,
      metalness: 0.3,
    });

    const indigoGlowMat = new THREE.MeshStandardMaterial({
      color: 0x7357e8,
      emissive: 0x7357e8,
      emissiveIntensity: 0.72,
      roughness: 0.22,
      metalness: 0.35,
    });

    const softVioletMat = new THREE.MeshPhysicalMaterial({
      color: 0xb8a9ff,
      metalness: 0.1,
      roughness: 0.12,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1.0,
    });

    // 1. Rich Royal Blue & Indigo Knowledge Sphere (striking focal anchor on white hero!)
    const sphereAssembly = new THREE.Group();
    worldGroup.add(sphereAssembly);

    const coreShaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeepNavy: { value: new THREE.Color(0x0f172a) },
        uMidnight: { value: new THREE.Color(0x172554) },
        uRoyalBlue: { value: new THREE.Color(0x315fea) },
        uIndigo: { value: new THREE.Color(0x7357e8) },
        uSkyBlue: { value: new THREE.Color(0x62c9f5) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vPos;
        uniform float uTime;

        void main() {
          vPos = position;
          float ripple = sin(position.x * 2.5 + uTime * 1.0) * cos(position.y * 2.5 - uTime * 0.85) * 0.04;
          vec3 displaced = position + normal * ripple;
          vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vPos;
        uniform float uTime;
        uniform vec3 uDeepNavy;
        uniform vec3 uMidnight;
        uniform vec3 uRoyalBlue;
        uniform vec3 uIndigo;
        uniform vec3 uSkyBlue;

        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.1);
          float band = 0.5 + 0.5 * sin(vPos.y * 2.2 + vPos.x * 1.4 + uTime * 0.6);
          vec3 midTone = mix(uRoyalBlue, uIndigo, band);
          vec3 coreTone = mix(uDeepNavy, uMidnight, 0.45 + 0.35 * vPos.y);
          vec3 color = mix(coreTone, midTone, 0.48 + fresnel * 0.52);
          color = mix(color, uSkyBlue, pow(fresnel, 1.8) * 0.78);
          float spec = pow(max(dot(reflect(-vec3(0.5, 0.75, 0.55), vNormal), vViewDir), 0.0), 24.0);
          color += vec3(0.95, 0.98, 1.0) * spec * 0.55;
          gl_FragColor = vec4(color, 0.98);
        }
      `,
    });

    const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 5), coreShaderMat);
    sphereAssembly.add(coreMesh);

    // Subtle geodesic meridian lattice
    const geodesicGeo = new THREE.IcosahedronGeometry(1.74, 2);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x62c9f5,
      transparent: true,
      opacity: 0.38,
    });
    const geodesicCage = new THREE.LineSegments(new THREE.WireframeGeometry(geodesicGeo), wireMat);
    sphereAssembly.add(geodesicCage);

    // Translucent outer royal-blue clearcoat shell
    const outerShell = new THREE.Mesh(new THREE.SphereGeometry(1.86, 36, 36), royalBlueGlassMat);
    outerShell.renderOrder = 2;
    sphereAssembly.add(outerShell);

    // Soft pastel halo behind the rich blue sphere so it sits effortlessly in white space
    const haloTex = createRadialGlowTexture(
      'rgba(49, 95, 234, 0.28)',
      'rgba(115, 87, 232, 0.14)',
      'rgba(248, 250, 255, 0)',
      256,
    );
    const haloSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, opacity: 0.85 }),
    );
    haloSprite.scale.set(7.6, 7.6, 1);
    haloSprite.position.set(0, 0, -1.2);
    worldGroup.add(haloSprite);

    // Soft grounding floor shadow below sphere
    const shadowTex = createRadialGlowTexture(
      'rgba(15, 23, 42, 0.18)',
      'rgba(49, 95, 234, 0.06)',
      'rgba(248, 250, 255, 0)',
      128,
    );
    const floorShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.set(0, -2.95, 0);
    worldGroup.add(floorShadow);

    // 2. Three Glowing Orbital Rings with precision collars & luminous nodes
    const gimbalRings = [];
    const ringSpecs = [
      { radius: 2.34, tube: 0.028, rx: 1.18, ry: 0.22, mat: brushedPlatinumMat, accent: skyGlowMat },
      { radius: 2.72, tube: 0.022, rx: 0.44, ry: 1.08, mat: indigoGlowMat, accent: skyGlowMat },
      { radius: 3.12, tube: 0.016, rx: -0.78, ry: 0.56, mat: midnightNavyMat, accent: softVioletMat },
      { radius: 3.45, tube: 0.012, rx: 1.48, ry: -0.35, mat: skyGlowMat, accent: brushedPlatinumMat },
    ];

    ringSpecs.forEach((spec, idx) => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.set(spec.rx, spec.ry, idx * 0.45);

      ringGroup.add(new THREE.Mesh(new THREE.TorusGeometry(spec.radius, spec.tube, 16, 128), spec.mat));

      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(spec.tube * 2.15, spec.tube * 2.15, 0.13, 12),
          spec.accent,
        );
        collar.position.set(Math.cos(angle) * spec.radius, Math.sin(angle) * spec.radius, 0);
        collar.rotation.z = angle;
        ringGroup.add(collar);
      }

      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 16), spec.accent);
      beacon.position.set(spec.radius, 0, 0);
      ringGroup.add(beacon);

      worldGroup.add(ringGroup);
      gimbalRings.push(ringGroup);
    });

    // 3. Floating Coding & Educational 3D Objects
    const relics = [];

    // Relic A: Layered Coding/Knowledge Book Tablet
    const bookGroup = new THREE.Group();
    const coverGeo = new THREE.BoxGeometry(0.56, 0.72, 0.045);
    const leftCover = new THREE.Mesh(coverGeo, midnightNavyMat);
    leftCover.position.set(-0.24, 0, 0.08);
    leftCover.rotation.y = 0.36;
    const rightCover = new THREE.Mesh(coverGeo, midnightNavyMat);
    rightCover.position.set(0.24, 0, 0.08);
    rightCover.rotation.y = -0.36;
    const pageCore = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.64, 0.08), brushedPlatinumMat);
    const spineBar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.76, 12), skyGlowMat);
    spineBar.position.set(0, 0, -0.04);
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.68, 0.025), indigoGlowMat);
    ribbon.position.set(0, 0, 0.06);
    bookGroup.add(leftCover, rightCover, pageCore, spineBar, ribbon);
    worldGroup.add(bookGroup);
    relics.push({
      group: bookGroup,
      radius: 3.55,
      speed: 0.22,
      phase: 0.35,
      yOffset: 1.05,
      spinAxis: new THREE.Vector3(0.3, 1, 0.2).normalize(),
      spinSpeed: 0.44,
    });

    // Relic B: Geometric Code Cube Frame (modular software architecture)
    const cubeGroup = new THREE.Group();
    const frameEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.56, 0.56, 0.56)),
      new THREE.LineBasicMaterial({ color: 0x315fea }),
    );
    const innerCube = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), midnightNavyMat);
    const cubeRing = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.018, 10, 48), skyGlowMat);
    cubeRing.rotation.set(0.8, 0.4, 0);
    const vertexPin = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), indigoGlowMat);
    vertexPin.position.set(0.28, 0.28, 0.28);
    cubeGroup.add(frameEdges, innerCube, cubeRing, vertexPin);
    worldGroup.add(cubeGroup);
    relics.push({
      group: cubeGroup,
      radius: 3.35,
      speed: 0.2,
      phase: 3.85,
      yOffset: 0.42,
      spinAxis: new THREE.Vector3(0.5, 0.8, 0.2).normalize(),
      spinSpeed: 0.5,
    });

    // Relic C: Faceted Violet Knowledge Prism
    const prismGroup = new THREE.Group();
    const prismShell = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), softVioletMat);
    prismShell.scale.set(0.82, 1.38, 0.82);
    const prismCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), indigoGlowMat);
    const prismBand = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.022, 10, 32), brushedPlatinumMat);
    prismBand.rotation.x = Math.PI / 2;
    prismGroup.add(prismShell, prismCore, prismBand);
    worldGroup.add(prismGroup);
    relics.push({
      group: prismGroup,
      radius: 3.7,
      speed: 0.18,
      phase: 2.05,
      yOffset: -0.92,
      spinAxis: new THREE.Vector3(0.2, 1, 0.35).normalize(),
      spinSpeed: 0.56,
    });

    // Relic D: Neural Triad Cluster
    const triadGroup = new THREE.Group();
    const nodePositions = [
      new THREE.Vector3(-0.27, -0.18, 0),
      new THREE.Vector3(0.27, -0.14, 0.1),
      new THREE.Vector3(0, 0.26, -0.06),
    ];
    nodePositions.forEach((p, idx) => {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(idx === 2 ? 0.13 : 0.1, 16, 16),
        idx === 2 ? skyGlowMat : idx === 0 ? indigoGlowMat : midnightNavyMat,
      );
      node.position.copy(p);
      triadGroup.add(node);
    });
    const rodMat = new THREE.MeshStandardMaterial({ color: 0x315fea, metalness: 0.6, roughness: 0.28 });
    for (let i = 0; i < 3; i++) {
      const a = nodePositions[i];
      const b = nodePositions[(i + 1) % 3];
      const dir = new THREE.Vector3().subVectors(b, a);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, dir.length(), 8), rodMat);
      rod.position.copy(a).add(b).multiplyScalar(0.5);
      rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      triadGroup.add(rod);
    }
    worldGroup.add(triadGroup);
    relics.push({
      group: triadGroup,
      radius: 3.9,
      speed: 0.15,
      phase: 5.25,
      yOffset: -0.35,
      spinAxis: new THREE.Vector3(0.1, 1, -0.4).normalize(),
      spinSpeed: 0.38,
    });

    // Relic E: Stylized Code Terminal Brackets (< >)
    const bracketGroup = new THREE.Group();
    const segMat = new THREE.MeshStandardMaterial({ color: 0x315fea, metalness: 0.55, roughness: 0.25 });
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.065), segMat);
    l1.position.set(-0.22, 0.1, 0);
    l1.rotation.z = 0.65;
    const l2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.065), segMat);
    l2.position.set(-0.22, -0.1, 0);
    l2.rotation.z = -0.65;
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.065), indigoGlowMat);
    r1.position.set(0.22, 0.1, 0);
    r1.rotation.z = -0.65;
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.065), indigoGlowMat);
    r2.position.set(0.22, -0.1, 0);
    r2.rotation.z = 0.65;
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.055), skyGlowMat);
    slash.rotation.z = -0.28;
    bracketGroup.add(l1, l2, r1, r2, slash);
    worldGroup.add(bracketGroup);
    relics.push({
      group: bracketGroup,
      radius: 3.18,
      speed: 0.24,
      phase: 1.35,
      yOffset: -1.25,
      spinAxis: new THREE.Vector3(0.2, 1, -0.18).normalize(),
      spinSpeed: 0.52,
    });

    // 4. Floating precision blue/indigo/violet particles
    const particleCount = 240;
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.4,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;

    const pData = new Float32Array(particleCount * 4);
    const palette = [0x315fea, 0x7357e8, 0x62c9f5, 0xb8a9ff, 0x172554];

    for (let i = 0; i < particleCount; i++) {
      const r = 3.0 + Math.random() * 7.2;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 7.8;
      pData[i * 4] = r;
      pData[i * 4 + 1] = theta;
      pData[i * 4 + 2] = y;
      pData[i * 4 + 3] = 0.05 + Math.random() * 0.09;

      _dummy.position.set(Math.cos(theta) * r - 0.5, y, Math.sin(theta) * r - 1.5);
      _dummy.scale.setScalar(0.55 + Math.random() * 0.9);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      _color.setHex(palette[i % palette.length]);
      particles.setColorAt(i, _color);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const scheduler = createFrameScheduler(renderer, scene, camera, isSoftwareGl);

    const onPointerMove = (e) => {
      pointerRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      updateHeroOffset();
      if (reduced) scheduler.drawOnce();
    };

    const animateFrame = (delta, elapsed) => {
      pointerRef.current.x = THREE.MathUtils.damp(pointerRef.current.x, pointerRef.current.targetX, 3.0, delta);
      pointerRef.current.y = THREE.MathUtils.damp(pointerRef.current.y, pointerRef.current.targetY, 3.0, delta);

      coreShaderMat.uniforms.uTime.value = elapsed;

      sphereAssembly.rotation.y = elapsed * 0.14 + pointerRef.current.x * 0.28;
      sphereAssembly.rotation.x = Math.sin(elapsed * 0.25) * 0.08 - pointerRef.current.y * 0.2;
      geodesicCage.rotation.y = -elapsed * 0.09;

      const bob = Math.sin(elapsed * 0.78) * 0.12;
      sphereAssembly.position.y = bob;
      floorShadow.scale.setScalar(1 - bob * 0.35);

      gimbalRings[0].rotation.z = elapsed * 0.17;
      gimbalRings[1].rotation.z = -elapsed * 0.13;
      gimbalRings[2].rotation.y = ringSpecs[2].ry + elapsed * 0.11;
      gimbalRings[3].rotation.x = ringSpecs[3].rx + Math.sin(elapsed * 0.22) * 0.15;

      for (const relic of relics) {
        const a = relic.phase + elapsed * relic.speed;
        relic.group.position.set(
          Math.cos(a) * relic.radius,
          relic.yOffset + Math.sin(elapsed * 0.85 + relic.phase) * 0.26,
          Math.sin(a) * relic.radius * 0.72,
        );
        relic.group.rotateOnAxis(relic.spinAxis, relic.spinSpeed * delta);
      }

      for (let i = 0; i < particleCount; i++) {
        const r = pData[i * 4];
        const theta = pData[i * 4 + 1] + elapsed * pData[i * 4 + 3] * 0.24;
        const y = pData[i * 4 + 2] + Math.sin(elapsed * 0.52 + i * 0.41) * 0.24;
        _dummy.position.set(Math.cos(theta) * r - 0.5, y, Math.sin(theta) * r - 1.5);
        _dummy.rotation.set(elapsed * 0.25 + i, elapsed * 0.2, 0);
        const s = 0.5 + 0.5 * Math.sin(elapsed * 1.15 + i * 1.3);
        _dummy.scale.setScalar(0.45 + s * 0.65);
        _dummy.updateMatrix();
        particles.setMatrixAt(i, _dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerRef.current.x * 0.55, 2.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.35 + pointerRef.current.y * 0.36, 2.2, delta);
      camera.lookAt(0, 0, 0);
    };

    const onContextLost = (e) => {
      e.preventDefault();
      scheduler.stop();
    };
    const onContextRestored = () => {
      if (!reduced) scheduler.start(animateFrame);
      else scheduler.drawOnce();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    if (reduced) {
      animateFrame(0.016, 1.2);
      scheduler.drawOnce();
    } else {
      scheduler.start(animateFrame);
    }

    return () => {
      scheduler.stop();
      window.removeEventListener('pointermove', onPointerMove);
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
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(49,95,234,0.28),rgba(115,87,232,0.16)_35%,rgba(248,250,255,0)_70%)]"
      />
    );
  }

  return <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
