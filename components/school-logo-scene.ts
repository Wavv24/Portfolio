import * as THREE from "three";
import { schoolLogos, type School } from "@/lib/profile";

const REST_PITCH = 0.09;

function createStudioEnv(renderer: THREE.WebGLRenderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.42, "#fff3d6");
  grad.addColorStop(0.58, "#5889a8");
  grad.addColorStop(1, "#1a4654");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(28, 10, 68, 34);
  ctx.fillStyle = "#dff6ff";
  ctx.fillRect(164, 20, 52, 30);
  ctx.fillStyle = "#fff1c7";
  ctx.fillRect(92, 86, 72, 18);
  const envSrc = new THREE.CanvasTexture(canvas);
  envSrc.mapping = THREE.EquirectangularReflectionMapping;
  envSrc.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromEquirectangular(envSrc);
  envSrc.dispose();
  pmrem.dispose();
  return target;
}

function createFrontTexture(image: HTMLImageElement, maxAniso: number, school: School) {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  // The CCTC seal spans 1600 of the 2048 source pixels. Only the circular
  // face samples the texture, so the blue background stays outside the rim.
  const crop = Math.min(image.naturalWidth, image.naturalHeight) * (school === "cctc" ? 1600 / 2048 : .84);
  const sx = (image.naturalWidth - crop) / 2;
  const sy = (image.naturalHeight - crop) / 2 - (school === "uc" ? crop * .01 : 0);
  ctx.drawImage(image, sx, sy, crop, crop, 0, 0, size, size);
  if (school === "uc") finishUcFace(ctx, size);
  return faceTexture(canvas, maxAniso);
}

function finishUcFace(ctx: CanvasRenderingContext2D, size: number) {
  const imgData = ctx.getImageData(0, 0, size, size);
  const data = imgData.data;

  // Lift neutral pale-gray badge circle cleanly to pure white while keeping all UC strokes rich and crisp.
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;

    if (chroma < 12 && min > 224) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    } else if (b > r + 10) {
      // Gently reinforce thin royal-blue/cyan serif edges so they stay solid when minified to ~100px.
      data[i] = Math.round(Math.pow(r / 255, 1.22) * 255);
      data[i + 1] = Math.round(Math.pow(g / 255, 1.16) * 255);
      data[i + 2] = Math.round(Math.pow(b / 255, 1.06) * 255);
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // Clean subtle inner trim circle inside the gold bezel.
  ctx.strokeStyle = "rgba(0, 74, 147, 0.16)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.478, 0, Math.PI * 2);
  ctx.stroke();
}

function faceTexture(canvas: HTMLCanvasElement, maxAniso: number) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createBackTexture(maxAniso: number, school: School) {
  const cctc = school === "cctc";
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createRadialGradient(size * 0.36, size * 0.32, 60, size / 2, size / 2, size * 0.54);
  bg.addColorStop(0, cctc ? "#39389c" : "#1564b0");
  bg.addColorStop(1, cctc ? "#161448" : "#073568");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = cctc ? "rgba(227,232,255,.65)" : "rgba(234, 198, 92, 0.28)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 412, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 376, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = cctc ? "#f0f4ff" : "#f5d36b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = cctc ? "700 208px Georgia, serif" : "700 330px Georgia, serif";
  ctx.fillText(school.toUpperCase(), size / 2, size * 0.44, 674);

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 56px Manrope, sans-serif";
  ctx.fillText(cctc ? "TOLEDO CITY, CEBU" : "UNIVERSITY OF CEBU", size / 2, size * 0.65, 610);

  ctx.strokeStyle = cctc ? "#f05449" : "#29bdf5";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(size * 0.30, size * 0.735);
  ctx.quadraticCurveTo(size * 0.5, size * 0.695, size * 0.70, size * 0.735);
  ctx.stroke();

  return faceTexture(canvas, maxAniso);
}

function createShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, "rgba(16, 47, 50, 0.26)");
  grad.addColorStop(0.55, "rgba(16, 47, 50, 0.10)");
  grad.addColorStop(1, "rgba(16, 47, 50, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export interface SchoolLogoController {
  hover(x: number, y: number): void;
  startDrag(): void;
  drag(dx: number, dy: number): void;
  endDrag(): void;
  turn(dx: number, dy: number): void;
  reset(): void;
  dispose(): void;
}

export async function createSchoolLogoScene(container: HTMLDivElement, school: School): Promise<SchoolLogoController> {
  const cctc = school === "cctc";
  const restYaw = cctc ? 0.24 : -0.24;
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${school} logo image`));
    img.src = schoolLogos[school].src;
  });

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "default" });
  // Supersample the small badge canvas (at least 2.5x, capped at 3x) so text stays HD even on 1x monitors.
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2.5), 3));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor("#f4e3bc", 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envTarget = createStudioEnv(renderer);
  if (envTarget) scene.environment = envTarget.texture;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 30);
  camera.position.set(0, 0.06, 5.1);
  camera.lookAt(0, -0.02, 0);

  scene.add(new THREE.HemisphereLight("#ffffff", "#5a7c87", 1.35));
  const key = new THREE.DirectionalLight("#ffffff", 1.55);
  key.position.set(2.8, 3.6, 5.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#a8e6ff", 0.95);
  rim.position.set(-4.0, -1.0, 2.8);
  scene.add(rim);
  const bounce = new THREE.DirectionalLight("#f4e3bc", 0.65);
  bounce.position.set(0, -3.5, 2.5);
  scene.add(bounce);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T) => { geometries.push(g); return g; };
  const trackMat = <T extends THREE.Material>(m: T) => { materials.push(m); return m; };

  const medallion = new THREE.Group();
  scene.add(medallion);

  // The beveled side band gives both emblems depth as they turn.
  const profile = [
    new THREE.Vector2(0.001, -0.132),
    new THREE.Vector2(0.955, -0.132),
    new THREE.Vector2(0.996, -0.106),
    new THREE.Vector2(1.022, -0.052),
    new THREE.Vector2(1.030, 0),
    new THREE.Vector2(1.022, 0.052),
    new THREE.Vector2(0.996, 0.106),
    new THREE.Vector2(0.955, 0.132),
    new THREE.Vector2(0.001, 0.132),
  ];
  const bodyGeo = trackGeo(new THREE.LatheGeometry(profile, 80));
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMat = trackMat(new THREE.MeshPhysicalMaterial({
    color: cctc ? "#2c2988" : "#0b4f94",
    metalness: 0.44,
    roughness: 0.26,
    clearcoat: 0.8,
    clearcoatRoughness: 0.14,
  }));
  medallion.add(new THREE.Mesh(bodyGeo, bodyMat));

  // Silver for the braided CCTC border, gold for UC.
  const bezelGeo = trackGeo(new THREE.TorusGeometry(0.966, 0.038, 20, 80));
  const bezelMat = trackMat(new THREE.MeshStandardMaterial({
    color: cctc ? "#d9dfef" : "#eac458",
    metalness: 0.78,
    roughness: 0.22,
  }));
  const frontBezel = new THREE.Mesh(bezelGeo, bezelMat);
  frontBezel.position.z = 0.112;
  medallion.add(frontBezel);
  const backBezel = new THREE.Mesh(bezelGeo, bezelMat);
  backBezel.position.z = -0.112;
  medallion.add(backBezel);

  // Carry the red band on the CCTC seal around the edge.
  const equatorGeo = trackGeo(new THREE.TorusGeometry(1.028, 0.014, 12, 80));
  const trim = cctc ? trackMat(new THREE.MeshStandardMaterial({ color: "#c9302c", metalness: .35, roughness: .28 })) : bezelMat;
  medallion.add(new THREE.Mesh(equatorGeo, trim));

  // Razor-sharp HD front face: pure white enamel with subtle emissive lift so it never turns muddy gray.
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
  const frontTex = createFrontTexture(image, maxAniso, school);
  textures.push(frontTex);

  const faceGeo = trackGeo(new THREE.CircleGeometry(0.944, 80));
  const frontMat = trackMat(new THREE.MeshStandardMaterial({
    map: frontTex,
    color: new THREE.Color(0.32, 0.32, 0.32),
    emissive: new THREE.Color("#ffffff"),
    emissiveMap: frontTex,
    emissiveIntensity: 0.68,
    roughness: 1,
    metalness: 0,
    envMapIntensity: 0,
  }));
  const frontFace = new THREE.Mesh(faceGeo, frontMat);
  frontFace.position.z = 0.134;
  medallion.add(frontFace);

  const backTex = createBackTexture(maxAniso, school);
  textures.push(backTex);

  const backMat = trackMat(new THREE.MeshStandardMaterial({
    map: backTex,
    color: new THREE.Color(0.45, 0.45, 0.45),
    emissive: new THREE.Color("#ffffff"),
    emissiveMap: backTex,
    emissiveIntensity: 0.55,
    roughness: 0.85,
    metalness: 0.08,
    envMapIntensity: 0.12,
  }));
  const backFace = new THREE.Mesh(faceGeo, backMat);
  backFace.position.z = -0.134;
  backFace.rotation.y = Math.PI;
  medallion.add(backFace);

  // Soft grounded contact shadow underneath the floating medallion.
  const shadowTex = createShadowTexture();
  textures.push(shadowTex);
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(1.88, 0.58));
  const shadowMat = trackMat(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.position.set(0, -1.16, -0.18);
  scene.add(shadow);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let targetYaw = restYaw, targetPitch = REST_PITCH;
  let currentYaw = restYaw, currentPitch = REST_PITCH;
  let hoverX = 0, hoverY = 0;
  let velYaw = 0, velPitch = 0;
  let dragging = false, visible = false, frame = 0, lastTime = 0, elapsed = cctc ? 2.2 : 0;

  const renderFrame = (floatOffset = 0, swayYaw = 0, swayPitch = 0) => {
    medallion.position.y = floatOffset;
    medallion.rotation.set(currentPitch + swayPitch, currentYaw + swayYaw, 0);
    const scale = 1 - floatOffset * 1.1;
    shadow.scale.set(scale, scale, 1);
    shadowMat.opacity = 0.9 - floatOffset * 2.2;
    renderer.render(scene, camera);
  };

  const stopLoop = () => {
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    lastTime = 0;
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;

    if (!dragging) {
      targetYaw += velYaw * dt;
      targetPitch = Math.max(-0.95, Math.min(0.95, targetPitch + velPitch * dt));
      const friction = Math.exp(-5.5 * dt);
      velYaw *= friction;
      velPitch *= friction;
      if (Math.abs(velYaw) < 0.002) velYaw = 0;
      if (Math.abs(velPitch) < 0.002) velPitch = 0;
    }

    const goalYaw = targetYaw + (reduced.matches ? 0 : hoverX * 0.42);
    const goalPitch = Math.max(-1.05, Math.min(1.05, targetPitch + (reduced.matches ? 0 : hoverY * 0.28)));
    const alpha = 1 - Math.exp(-11 * dt);
    currentYaw += (goalYaw - currentYaw) * alpha;
    currentPitch += (goalPitch - currentPitch) * alpha;

    const ambient = visible && !document.hidden && !reduced.matches;
    if (ambient) elapsed += dt;
    const floatY = ambient ? Math.sin(elapsed * 1.5) * 0.038 : 0;
    const swayYaw = ambient && !dragging ? Math.sin(elapsed * 0.9) * 0.12 : 0;
    const swayPitch = ambient && !dragging ? Math.cos(elapsed * 0.78) * 0.04 : 0;

    renderFrame(floatY, swayYaw, swayPitch);

    const settling = Math.abs(goalYaw - currentYaw) > 0.0008 || Math.abs(goalPitch - currentPitch) > 0.0008 || Math.abs(velYaw) > 0.002 || Math.abs(velPitch) > 0.002;
    if ((ambient || settling) && !document.hidden) {
      frame = requestAnimationFrame(tick);
    } else {
      lastTime = 0;
    }
  };

  const ensureLoop = () => {
    if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    if (reduced.matches) velYaw = velPitch = 0;
    if (document.hidden) { stopLoop(); return; }
    if (visible && !reduced.matches) {
      ensureLoop();
    } else {
      stopLoop();
      currentYaw = targetYaw;
      currentPitch = targetPitch;
      renderFrame(0, 0, 0);
    }
  };

  const resize = () => {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderFrame(0, 0, 0);
  };

  const sizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  }, { threshold: 0.05 });

  sizeObserver.observe(container);
  visibilityObserver.observe(container);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  resize();

  return {
    hover(x: number, y: number) {
      hoverX = x;
      hoverY = y;
      if (!reduced.matches) ensureLoop();
    },
    startDrag() {
      dragging = true;
      velYaw = 0;
      velPitch = 0;
      if (!reduced.matches) ensureLoop();
    },
    drag(dx: number, dy: number) {
      targetYaw += dx;
      targetPitch = Math.max(-0.95, Math.min(0.95, targetPitch + dy));
      velYaw = reduced.matches ? 0 : dx * 28;
      velPitch = reduced.matches ? 0 : dy * 18;
      if (reduced.matches) {
        currentYaw = targetYaw;
        currentPitch = targetPitch;
        renderFrame(0, 0, 0);
      } else {
        ensureLoop();
      }
    },
    endDrag() {
      dragging = false;
      if (!reduced.matches) ensureLoop();
    },
    turn(dx: number, dy: number) {
      velYaw = 0;
      velPitch = 0;
      targetYaw += dx;
      targetPitch = Math.max(-0.95, Math.min(0.95, targetPitch + dy));
      if (reduced.matches) {
        currentYaw = targetYaw;
        currentPitch = targetPitch;
        renderFrame(0, 0, 0);
      } else {
        ensureLoop();
      }
    },
    reset() {
      velYaw = 0;
      velPitch = 0;
      hoverX = 0;
      hoverY = 0;
      targetYaw = restYaw;
      targetPitch = REST_PITCH;
      if (reduced.matches) {
        currentYaw = restYaw;
        currentPitch = REST_PITCH;
        renderFrame(0, 0, 0);
      } else {
        ensureLoop();
      }
    },
    dispose() {
      stopLoop();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      geometries.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
      textures.forEach(t => t.dispose());
      envTarget?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
