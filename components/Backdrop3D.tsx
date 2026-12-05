import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const COLORS = ['#1746e0', '#ff4d00', '#10100f'];
/** World units the camera travels from the top of the page to the bottom. */
const DEPTH = 60;

/** Wireframe solids behind the whole page; the camera sinks through them on scroll. */
export default function Backdrop3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return; // Decoration only.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 80);
    camera.position.z = 14;

    const shapes = [
      new THREE.IcosahedronGeometry(1.4),
      new THREE.BoxGeometry(1.8, 1.8, 1.8),
      new THREE.TorusGeometry(1.2, 0.4, 8, 18),
      new THREE.OctahedronGeometry(1.5),
    ].map((geometry) => {
      const edges = new THREE.EdgesGeometry(geometry);
      geometry.dispose();
      return edges;
    });
    const materials = COLORS.map((color) => new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.26 }));
    const solids = Array.from({ length: 26 }, (_, i) => {
      const solid = new THREE.LineSegments(shapes[i % shapes.length], materials[i % materials.length]);
      // Deterministic scatter, kept toward the sides so text stays readable.
      const side = i % 2 ? 1 : -1;
      solid.position.set(side * (5 + ((i * 37) % 60) / 10), 6 - (i / 26) * (DEPTH + 8), -((i * 53) % 90) / 10);
      solid.rotation.set(i, i * 0.7, 0);
      scene.add(solid);
      return solid;
    });

    const state = { progress: 0, x: 0, y: 0 };
    const render = () => {
      camera.position.x = state.x;
      camera.position.y = -state.progress * DEPTH + state.y;
      solids.forEach((solid, i) => {
        const turn = state.progress * (8 + (i % 5) * 3);
        solid.rotation.set(i + turn * 0.6, i * 0.7 + turn, 0);
      });
      renderer.render(scene, camera);
    };
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      render();
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointer = (event: PointerEvent) => {
      gsap.to(state, {
        x: (event.clientX / window.innerWidth - 0.5) * 1.6,
        y: -(event.clientY / window.innerHeight - 0.5),
        duration: 0.8,
        overwrite: 'auto',
        onUpdate: render,
      });
    };
    window.addEventListener('pointermove', onPointer);

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        state.progress = self.progress;
        render();
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(state);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      shapes.forEach((shape) => shape.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas className="backdrop-3d" ref={canvasRef} aria-hidden="true" />;
}
