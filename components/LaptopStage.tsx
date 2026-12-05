import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { latestProjects } from '../data';

const INK = '#10100f';
const PAPER = '#f4f0e7';
const COBALT = '#1746e0';
const ORANGE = '#ff4d00';

const layers = [
  { name: 'Interfaz', text: 'Lo que la persona ve y toca.', color: COBALT },
  { name: 'Lógica', text: 'Las reglas que hacen que funcione.', color: ORANGE },
  { name: 'Datos', text: 'Lo que se guarda y no se puede perder.', color: INK },
  { name: 'Infraestructura', text: 'Dónde corre y cómo llega a producción.', color: '#4e4b45' },
];

const captions = [
  { name: 'Un solo sistema', text: 'Desplázate para abrirlo.' },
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
  g.fillText(layers[index].name.toUpperCase(), 32, 60);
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

function buildScene(onTextureLoad: () => void) {
  const scene = new THREE.Scene();
  const rig = new THREE.Group();
  scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8478, 2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const body = new THREE.MeshStandardMaterial({ color: '#2b2a28', metalness: 0.5, roughness: 0.45 });
  const keyMaterial = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.8 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.16, 2.8), body);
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
  const lid = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.1, 2.8), body);
  lid.position.set(0, 0.05, 1.4);
  hinge.add(lid);
  const screenMaterial = new THREE.MeshBasicMaterial({ color: COBALT });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.95, 2.55), screenMaterial);
  screen.rotation.x = Math.PI / 2;
  screen.position.y = -0.056;
  lid.add(screen);

  const slabs = layers.map((_, index) => {
    const face = new THREE.MeshBasicMaterial({ map: layerTexture(index), transparent: true });
    const side = new THREE.MeshBasicMaterial({ color: PAPER, transparent: true });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 2.36), [side, side, face, side, side, side]);
    slab.visible = false;
    rig.add(slab);
    return { slab, materials: [face, side] };
  });

  const loader = new THREE.TextureLoader();
  const screens = latestProjects.map((project) => {
    const material = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    mesh.visible = false;
    scene.add(mesh);
    const size = { width: 4, height: 2.5 };
    material.map = loader.load(project.image!, (texture) => {
      const image = texture.image as HTMLImageElement;
      size.height = Math.min(3.1, (4 * image.height) / image.width);
      size.width = (size.height * image.width) / image.height;
      onTextureLoad();
    });
    material.map.colorSpace = THREE.SRGBColorSpace;
    return { mesh, material, size };
  });

  const pose = (p: number) => {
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

    rig.rotation.y = -0.55 + span(p, 0, 1) * 1.1;
    rig.position.y = -0.4 - spread * 1.1;

    screens.forEach(({ mesh, material, size }, index) => {
      const start = PROJECTS_START + index * PROJECT_LENGTH;
      const arrive = span(p, start, start + PROJECT_LENGTH * 0.55);
      const isLast = index === screens.length - 1;
      const leave = isLast ? 0 : span(p, start + PROJECT_LENGTH * 0.85, start + PROJECT_LENGTH * 1.15);
      mesh.visible = arrive > 0.01 && leave < 0.99;
      material.opacity = arrive * (1 - leave);
      mesh.position.set(leave * -3.5, THREE.MathUtils.lerp(0.2, 0.55, arrive) + leave, THREE.MathUtils.lerp(-0.8, 2.2, arrive));
      mesh.rotation.y = (1 - arrive) * 0.9 - leave * 0.8;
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
    let progress = 0;
    // Renders on demand only: no animation loop burning battery while idle.
    const render = () => {
      pose(progress);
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
      camera.lookAt(0, 0.35, 0);
      camera.updateProjectionMatrix();
      render();
    };
    // Frame the camera before anything renders: textures can load first.
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const trigger = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress = self.progress;
        setCaption(captionAt(progress));
        render();
      },
    });
    // This chunk loads late and adds height, so every trigger below moved.
    gsap.delayedCall(0, () => ScrollTrigger.refresh());

    return () => {
      trigger.kill();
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
          <p>{current.text}</p>
          {'url' in current && <a href={current.url} target="_blank" rel="noreferrer">Ver proyecto ↗</a>}
        </div>
      </div>
    </section>
  );
}
