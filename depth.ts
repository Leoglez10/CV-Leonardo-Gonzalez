import gsap from 'gsap';

/**
 * CSS 3D for the DOM sections: blocks swing into place as they scroll in, and a
 * few surfaces lean toward the pointer. Never list a direct child of a section
 * (the reveal transition owns its transform) or anything inside the patch bay or
 * education axis, which measure their own positions.
 */
const SWINGS: [string, gsap.TweenVars][] = [
  ['.section-heading h2, .section-content h2', { rotationX: 70, z: -160, transformOrigin: '50% 100%' }],
  ['.fact-grid > div', { rotationY: -75, z: -120, transformOrigin: '0% 50%' }],
  ['.profile-copy > p', { rotationY: -28, z: -120 }],
  ['.timeline article', { rotationY: -38, z: -260, transformOrigin: '0% 50%' }],
  ['.work-domain', { rotationX: -55, z: -200, transformOrigin: '50% 0%' }],
  ['.featured-shot', { rotationY: 34, rotationX: 12, z: -220 }],
  ['.github-mark, .github-copy, .github-cta', { rotationX: -70, z: -120 }],
  ['.stack-commands, .stack-output', { rotationX: 40, z: -180 }],
];

export function setupDepth() {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    SWINGS.forEach(([selector, from]) => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
        gsap.from(element, {
          ...from,
          transformPerspective: 1000,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'top 58%', scrub: 0.6 },
        });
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
