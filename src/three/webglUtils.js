import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function detectSoftwareGl() {
  if (typeof document === 'undefined') return true;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function createStudioRenderer(width, height, isSoftwareGl, alpha = true) {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  return renderer;
}

export function applyRoomEnvironment(renderer, scene) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();
  return envTarget.texture;
}

export function createRadialGlowTexture(
  innerColor = 'rgba(124, 92, 250, 0.55)',
  midColor = 'rgba(147, 197, 253, 0.30)',
  outerColor = 'rgba(250, 252, 255, 0)',
  size = 256,
) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, innerColor);
    gradient.addColorStop(0.4, midColor);
    gradient.addColorStop(1, outerColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createFrameScheduler(renderer, scene, camera, isSoftwareGl) {
  let frameId = 0;
  let active = false;
  let lastTime = performance.now();
  const startTime = lastTime;

  const afterDraw = (cb) => {
    const gl = renderer.getContext();
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!active) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    } else {
      frameId = window.setTimeout(cb, 90);
    }
  };

  return {
    start(tick) {
      if (active) return;
      active = true;
      lastTime = performance.now();

      const loop = () => {
        if (!active) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.08);
        const elapsed = (now - startTime) / 1000;
        lastTime = now;

        tick(delta, elapsed);
        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(loop);
        } else {
          frameId = window.requestAnimationFrame(loop);
        }
      };

      if (isSoftwareGl) {
        frameId = window.setTimeout(loop, 16);
      } else {
        frameId = window.requestAnimationFrame(loop);
      }
    },
    stop() {
      active = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    },
    drawOnce() {
      renderer.render(scene, camera);
    },
  };
}

export function disposeSceneResources(scene, renderer, envTexture) {
  scene.traverse((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    const mat = obj.material;
    if (mat) {
      const mats = Array.isArray(mat) ? mat : [mat];
      for (const m of mats) {
        if (m.map instanceof THREE.Texture) m.map.dispose();
        m.dispose();
      }
    }
  });
  if (envTexture) envTexture.dispose();
  renderer.dispose();
}
