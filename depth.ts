import gsap from 'gsap';

/**
 * Scroll animations, a different one per section, plus pointer tilt. Never list
 * a direct child of a section (the reveal transition owns its transform) or
 * anything inside the patch bay or education axis, which measure positions.
 * Headings already move on `y` (data-parallax), so use `yPercent` here.
 */
/** Phones and tablets get a lighter page: their GPUs cannot afford the extras. */
export const isTouch = window.matchMedia('(pointer: coarse)').matches;

type Vars = gsap.TweenVars | ((index: number) => gsap.TweenVars);

const ENTRANCES: [string, Vars][] = [
  // Profile: card flips.
  ['#profile h2', { xPercent: -60, opacity: 0 }],
  ['.profile-copy > p', { xPercent: 45, opacity: 0, filter: 'blur(12px)' }],
  ['.fact-grid > div', (i) => ({ rotationY: 180, scale: 0.6, opacity: 0, transformOrigin: i % 2 ? '100% 50%' : '0% 50%' })],
  // Experience: entries fly in from deep space, alternating sides.
  ['#experience h2', { skewX: -28, xPercent: 35, opacity: 0 }],
  ['.timeline article', (i) => ({ z: -900, xPercent: i % 2 ? -35 : 35, opacity: 0 })],
  // Work: zoom, swinging doors, folding flaps.
  ['#work h2', { scale: 2.2, opacity: 0, filter: 'blur(14px)', transformOrigin: '0% 50%' }],
  ['.featured-shot', (i) => ({ rotationY: i % 2 ? -68 : 68, xPercent: i % 2 ? 40 : -40, z: -300, transformOrigin: i % 2 ? '100% 50%' : '0% 50%' })],
  ['.work-domain', { rotationX: -92, opacity: 0, transformOrigin: '50% 0%' }],
  ['.github-mark, .github-copy, .github-cta', (i) => ({ rotation: i % 2 ? 9 : -9, scale: 0.4, opacity: 0 })],
  // Capabilities: terminal-style wipes.
  ['#capabilities h2', { clipPath: 'inset(0% 100% 0% 0%)', ease: 'steps(18)' }],
  ['.stack-commands', { clipPath: 'inset(0% 0% 100% 0%)', ease: 'steps(10)' }],
  ['.stack-output', { clipPath: 'inset(0% 100% 0% 0%)' }],
  // Credentials: rises out of a mask.
  ['#credentials h2', { clipPath: 'inset(100% 0% 0% 0%)', yPercent: 70 }],
  // Contact: drops in and settles.
  ['#contact h2', { yPercent: -90, rotationX: 85, opacity: 0, transformOrigin: '50% 0%' }],
  ['.contact-heading > p:last-child', { scale: 0.7, opacity: 0 }],
];

/** How each section leaves, so it is gone before the next one takes over. */
const EXITS: [string, gsap.TweenVars][] = [
  ['#home', { scale: 0.86 }],
  ['#profile', { xPercent: -14 }],
  ['#experience', { scale: 0.88 }],
  ['#work', { xPercent: 14 }],
  ['#capabilities', { rotationX: 24, transformPerspective: 1200 }],
  ['#credentials', { skewY: -4 }],
];

export function setupDepth() {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    ENTRANCES.forEach(([selector, vars]) => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((element, index) => {
        const from = { ...(typeof vars === 'function' ? vars(index) : vars) };
        // Animated blur repaints every frame.
        if (isTouch) delete from.filter;
        gsap.from(element, {
          transformPerspective: 1000,
          ease: 'none',
          ...from,
          scrollTrigger: { trigger: element, start: 'top 98%', end: 'top 68%', scrub: 0.25 },
        });
      });
    });

    EXITS.forEach(([selector, vars]) => {
      gsap.to(selector, {
        ...vars,
        opacity: 0,
        transformOrigin: '50% 100%',
        ease: 'none',
        scrollTrigger: { trigger: selector, start: 'bottom 55%', end: 'bottom 15%', scrub: true },
      });
    });
  });

  media.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
    const cleanups = gsap.utils.toArray<HTMLElement>('.featured-shot img, .portrait-frame img').map((element) => {
      const tilt = (x: number, y: number) =>
        gsap.to(element, { rotationY: x * 14, rotationX: -y * 14, transformPerspective: 800, duration: 0.4, overwrite: 'auto' });
      const move = (event: PointerEvent) => {
        const box = element.parentElement!.getBoundingClientRect();
        tilt((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
      };
      const leave = () => tilt(0, 0);
      element.addEventListener('pointermove', move);
      element.addEventListener('pointerleave', leave);
      return () => {
        element.removeEventListener('pointermove', move);
        element.removeEventListener('pointerleave', leave);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  });
}
