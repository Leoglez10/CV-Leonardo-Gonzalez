import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { latestProjects } from '../data';

const INK = '#10100f';
const PAPER = '#f4f0e7';
const COBALT = '#1746e0';
const ORANGE = '#ff4d00';

// Each layer is a real job from `experiences` in data.ts; keep them in sync.
const layers = [
  { name: 'Guanajuato Nos Une', tag: 'Interfaz', text: 'Hice el frontend de guanajuatonosune.org para el gobierno de Guanajuato: formularios y captura ciudadana. Salió mencionado en un periódico local.', color: COBALT },
  { name: 'Nexplea', tag: 'Lógica', text: 'Construí su sistema de reportes socioeconómicos para recursos humanos: acceso con usuario, autoguardado en la nube y PDF.', color: ORANGE },
  { name: 'Preparatoria 15', tag: 'Datos', text: 'En mi servicio social hice un sistema de inventario y otro de préstamo de equipos de cómputo.', color: INK },
  { name: 'Del equipo al contenedor', tag: 'Infraestructura', text: 'Reparé hardware y software de la comunidad escolar, y en Nexplea desplegué con Docker.', color: '#4e4b45' },
];

const captions = [
  { name: 'Soy Leo', text: 'Estudio Ingeniería en Computación en Guadalajara. Abre mi laptop: adentro está lo que he construido.' },
  ...layers,
  ...latestProjects.map((project) => ({ name: project.title, text: project.description, url: project.url })),
];

/** 0 before `from`, 1 after `to`, eased in between. */
const span = (p: number, from: number, to: number) => THREE.MathUtils.smoothstep(p, from, to);

const OPEN_END = 0.14;
const LAYERS = [0.16, 0.52] as const;
const PROJECTS_START = 0.55;
const PROJECT_LENGTH = (1 - PROJECTS_START) / latestProjects.length;

function captionAt(p: number) {
  if (p < LAYERS[0]) return 0;
  if (p < PROJECTS_START) {
    const step = (PROJECTS_START - LAYERS[0]) / layers.length;
    return 1 + Math.min(layers.length - 1, Math.floor((p - LAYERS[0]) / step));
  }
  return 1 + layers.length + Math.min(latestProjects.length - 1, Math.floor((p - PROJECTS_START) / PROJECT_LENGTH));
}

/** Schematic drawn on each slab, so no extra assets are needed. */
function layerTexture(index: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const g = canvas.getContext('2d')!;
  g.fillStyle = layers[index].color;
  g.fillRect(0, 0, 640, 420);
  g.fillStyle = g.strokeStyle = PAPER;
  g.lineWidth = 4;
  g.font = '600 34px "IBM Plex Mono", monospace';
  g.fillText(layers[index].tag.toUpperCase(), 32, 60);
  if (index === 0) {
    g.strokeRect(32, 100, 576, 80);
    [0, 1, 2].forEach((i) => g.strokeRect(32 + i * 198, 210, 180, 170));
  } else if (index === 1) {
    [380, 260, 440, 200, 340, 300].forEach((width, i) => g.fillRect(32 + (i % 3) * 36, 110 + i * 46, width, 14));
  } else if (index === 2) {
    for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) g.strokeRect(32 + col * 144, 100 + row * 56, 144, 56);
  } else {
    const nodes = [[110, 160], [320, 120], [530, 180], [210, 320], [440, 320]];
    [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4]].forEach(([a, b]) => {
      g.beginPath();
      g.moveTo(nodes[a][0], nodes[a][1]);
      g.lineTo(nodes[b][0], nodes[b][1]);
      g.stroke();
    });
    nodes.forEach(([x, y]) => g.fillRect(x - 26, y - 26, 52, 52));
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function canvasTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d')!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A terminal window for the laptop screen. */
const terminalTexture = () =>
  canvasTexture(790, 510, (g) => {
    g.fillStyle = '#0d1117';
    g.fillRect(0, 0, 790, 510);
    [ORANGE, PAPER, COBALT].forEach((color, i) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(28 + i * 26, 26, 8, 0, Math.PI * 2);
      g.fill();
    });
    const lines = ['$ whoami', 'Leonardo González · Guadalajara', '', '$ ls trabajo/', 'guanajuato-nos-une   nexplea', 'preparatoria-15', '', '$ ls proyectos/', 'finanzas  nubi  agent-skills'];
    g.font = '500 30px "IBM Plex Mono", monospace';
    lines.forEach((line, i) => {
      g.fillStyle = line.startsWith('$') ? '#ff8a5c' : '#c9d1d9';
      g.fillText(line, 36, 90 + i * 46);
    });
  });

const shadowTexture = () =>
  canvasTexture(256, 256, (g) => {
    const gradient = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(16,16,15,0.38)');
    gradient.addColorStop(1, 'rgba(16,16,15,0)');
    g.fillStyle = gradient;
    g.fillRect(0, 0, 256, 256);
  });

function buildScene(onTextureLoad: () => void) {
  const scene = new THREE.Scene();
  const rig = new THREE.Group();
  scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8478, 2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const body = new THREE.MeshStandardMaterial({ color: '#8d8a83', metalness: 0.65, roughness: 0.34 });
  const keyMaterial = new THREE.MeshStandardMaterial({ color: '#1c1b19', roughness: 0.7 });

  const base = new THREE.Mesh(new RoundedBoxGeometry(4.2, 0.16, 2.8, 4, 0.07), body);
  rig.add(base);
  const keyGeometry = new THREE.BoxGeometry(0.24, 0.05, 0.22);
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 12; col++) {
      const key = new THREE.Mesh(keyGeometry, keyMaterial);
      key.position.set(-1.65 + col * 0.3, 0.1, -0.95 + row * 0.28);
      base.add(key);
    }
  }
  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.7), keyMaterial);
  pad.position.set(0, 0.09, 0.9);
  base.add(pad);

  // The lid pivots on the back edge of the base.
  const hinge = new THREE.Group();
  hinge.position.set(0, 0.09, -1.4);
  rig.add(hinge);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(4.2, 0.1, 2.8, 4, 0.045), body);
  lid.position.set(0, 0.05, 1.4);
  hinge.add(lid);
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(4.08, 2.68), keyMaterial);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = -0.052;
  lid.add(bezel);
  const screenMaterial = new THREE.MeshBasicMaterial({ map: terminalTexture() });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.95, 2.55), screenMaterial);
  screen.rotation.x = Math.PI / 2;
  screen.position.y = -0.056;
  lid.add(screen);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(7.5, 5.5),
    new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.12;
  rig.add(shadow);

  const slabs = layers.map((_, index) => {
    const face = new THREE.MeshBasicMaterial({ map: layerTexture(index), transparent: true });
    const side = new THREE.MeshBasicMaterial({ color: PAPER, transparent: true });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 2.36), [side, side, face, side, side, side]);
    slab.visible = false;
    rig.add(slab);
    return { slab, materials: [face, side] };
  });

  const loader = new THREE.TextureLoader();
  const screens = latestProjects.map((project, index) => {
    const material = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    mesh.visible = false;
    const frameMaterial = new THREE.MeshBasicMaterial({ color: index % 2 ? ORANGE : COBALT, transparent: true });
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(1.025, 1.035), frameMaterial);
    frame.position.set(0.018, -0.026, -0.04);
    mesh.add(frame);
    scene.add(mesh);
    const size = { width: 4, height: 2.5 };
    material.map = loader.load(project.image!, (texture) => {
      const image = texture.image as HTMLImageElement;
      size.height = Math.min(3.1, (4 * image.height) / image.width);
      size.width = (size.height * image.width) / image.height;
      onTextureLoad();
    });
    material.map.colorSpace = THREE.SRGBColorSpace;
    return { mesh, material, frameMaterial, size };
  });

  const pose = (p: number, view: { x: number; y: number; shift: number }) => {
    const open = span(p, 0, OPEN_END);
    hinge.rotation.x = -open * 1.85;

    const explode = span(p, LAYERS[0], LAYERS[0] + 0.14);
    const regroup = span(p, LAYERS[1] - 0.04, PROJECTS_START);
    const spread = explode * (1 - regroup);
    slabs.forEach(({ slab, materials }, index) => {
      const order = layers.length - 1 - index;
      slab.visible = spread > 0.01;
      slab.position.set(0, 0.15 + spread * (0.55 + order * 0.72), spread * 0.35);
      const active = captionAt(p) === index + 1;
      slab.scale.setScalar(active ? 1.08 : 1);
      materials.forEach((material) => (material.opacity = Math.min(1, spread * 3) * (active ? 1 : 0.55)));
    });
    // The lid backs away so the stack reads clearly.
    hinge.position.z = -1.4 - spread * 0.9;

    rig.rotation.y = -0.55 + span(p, 0, 1) * 1.1 + view.x * 0.35 + (1 - open) * -1.4;
    rig.rotation.x = view.y * 0.14;
    rig.position.x = view.shift;
    rig.position.y = -0.4 - spread * 1.1;

    screens.forEach(({ mesh, material, frameMaterial, size }, index) => {
      const start = PROJECTS_START + index * PROJECT_LENGTH;
      const arrive = span(p, start, start + PROJECT_LENGTH * 0.55);
      const isLast = index === screens.length - 1;
      const leave = isLast ? 0 : span(p, start + PROJECT_LENGTH * 0.85, start + PROJECT_LENGTH * 1.15);
      mesh.visible = arrive > 0.01 && leave < 0.99;
      material.opacity = frameMaterial.opacity = arrive * (1 - leave);
      mesh.position.set(view.shift + leave * -4.5, THREE.MathUtils.lerp(0.2, 0.55, arrive) + leave, THREE.MathUtils.lerp(-0.8, 2.2, arrive));
      mesh.rotation.set(-view.y * 0.2, (1 - arrive) * 2.4 - leave * 1.2 + view.x * 0.3, 0);
      mesh.scale.set(size.width * arrive * 0.9 + 0.01, size.height * arrive * 0.9 + 0.01, 1);
    });
  };

  const dispose = () => {
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      [object.material].flat().forEach((material: THREE.Material & { map?: THREE.Texture | null }) => {
        material.map?.dispose();
        material.dispose();
      });
    });
  };

  return { scene, pose, dispose };
}

/**
 * Scroll-driven 3D laptop. Decoration plus captions: every project is also
 * listed as plain HTML in #work, so nothing is lost when this does not render.
 */
export default function LaptopStage() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [caption, setCaption] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const view = { progress: 0, x: 0, y: 0, shift: 0 };
    // Renders on demand only: no animation loop burning battery while idle.
    const render = () => {
      pose(view.progress, view);
      setCaption(captionAt(view.progress));
      renderer.render(scene, camera);
    };
    const { scene, pose, dispose } = buildScene(() => render());

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      // Pull back on narrow screens so the laptop still fits.
      const distance = Math.max(10, 10 / Math.max(camera.aspect, 0.45) * 0.95);
      camera.position.set(0, distance * 0.36, distance);
      // Wide: object sits right of the caption. Narrow: object sits above it.
      view.shift = camera.aspect > 1 ? 0.9 : 0;
      camera.lookAt(0, camera.aspect > 1 ? 0.35 : -0.9, 0);
      camera.updateProjectionMatrix();
      render();
    };
    // Frame the camera before anything renders: textures can load first.
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    // `scrub` eases the scene toward the scroll position instead of snapping.
    const tween = gsap.to(view, {
      progress: 1,
      ease: 'none',
      onUpdate: render,
      scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.35 },
    });
    // Clear the pinned view as the next section arrives.
    const exit = gsap.to(stage.firstElementChild, {
      opacity: 0,
      scale: 0.7,
      ease: 'none',
      scrollTrigger: { trigger: stage, start: 'bottom bottom', end: 'bottom 45%', scrub: true },
    });
    const onPointer = (event: PointerEvent) => {
      gsap.to(view, {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
        duration: 0.6,
        overwrite: 'auto',
        onUpdate: render,
      });
    };
    stage.addEventListener('pointermove', onPointer);
    // This chunk loads late and adds height, so every trigger below moved.
    gsap.delayedCall(0, () => ScrollTrigger.refresh());

    return () => {
      tween.scrollTrigger?.kill();
      exit.scrollTrigger?.kill();
      gsap.killTweensOf(view);
      stage.removeEventListener('pointermove', onPointer);
      observer.disconnect();
      dispose();
      renderer.dispose();
    };
  }, []);

  if (failed) return null;
  const current = captions[caption];

  return (
    <section className="laptop-stage" ref={stageRef} aria-label="Recorrido 3D del sistema">
      <div className="laptop-pin">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="laptop-caption" key={current.name}>
          <span>{String(caption + 1).padStart(2, '0')} / {String(captions.length).padStart(2, '0')}</span>
          <h2>{current.name}</h2>
          {'tag' in current && <small>{current.tag}</small>}
          <p>{current.text}</p>
          {'url' in current && <a href={current.url} target="_blank" rel="noreferrer">Ver proyecto ↗</a>}
        </div>
      </div>
    </section>
  );
}
