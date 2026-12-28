
// import { Children, useLayoutEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const THEMES = [
//   { bg: '#FFD6C2', accent: '#C2410C' },
//   { bg: '#CDE7FF', accent: '#1D4ED8' },
//   { bg: '#CFF5DC', accent: '#15803D' },
//   { bg: '#E9D8FF', accent: '#7E22CE' },
//   { bg: '#FFF0B8', accent: '#A16207' },
//   { bg: '#FFD3E2', accent: '#BE185D' },
// ];

// export default function ScrollCards({ children }) {
//   const root = useRef(null);

//   useLayoutEffect(() => {
//     const box = root.current;
//     const section = box.closest('section');
//     const items = gsap.utils.toArray('.sc-item', box);
//     const paint = (el, prop, value) => el?.style.setProperty(prop, value, 'important');

//     items.forEach((item, i) => {
//       const { bg, accent } = THEMES[i % THEMES.length];
//       paint(item.querySelector('article'), 'background', bg);
//       paint(item.querySelector('.animate-gentle-float'), 'background', accent);
//       paint(item.querySelector('.font-mono'), 'color', accent);
//       paint(item.querySelector('article .border-t'), 'color', accent);
//       paint(item.querySelector('article .border-t'), 'border-color', accent);
//     });

//     const mm = gsap.matchMedia();

//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       const side = () => (box.clientWidth + items[0].offsetWidth) / 2;

//       gsap.set(items, { transformPerspective: 3000 });

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: section,
//           start: () => (section.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'),
//           end: () => `+=${items.length * 600}`,
//           pin: true,
//           scrub: 1,
//           invalidateOnRefresh: true,
//         },
//       });

//       items.forEach((el, i) => {
//         const at = i * 2.2;

//         // right se seedha entry
//         tl.fromTo(el, { x: side }, { x: 0, duration: 1, ease: 'power1.out' }, at)
//           // beech mein 180 flip
//           .to(el, { rotationY: 90, duration: 0.4, ease: 'power1.in' }, at + 1)
//           .set(el, { rotationY: -90 }, at + 1.4)
//           .to(el, { rotationY: 0, duration: 0.4, ease: 'power1.out' }, at + 1.4)
//           // left mein seedha exit
//           .to(el, { x: () => -side(), duration: 1, ease: 'power1.in' }, at + 1.9);
//       });
//     });

//     return () => mm.revert();
//   }, []);

//   return (
//     <div
//       ref={root}
//       className="grid justify-items-center overflow-hidden py-4 motion-reduce:flex motion-reduce:gap-6 motion-reduce:overflow-x-auto"
//     >
//       {Children.map(children, (child) => (
//         <div className="sc-item flex [grid-area:1/1]">{child}</div>
//       ))}
//     </div>
//   );
// }
import { Children, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const THEMES = [
  { bg: '#FFD6C2', accent: '#C2410C' },
  { bg: '#CDE7FF', accent: '#1D4ED8' },
  { bg: '#CFF5DC', accent: '#15803D' },
  { bg: '#E9D8FF', accent: '#7E22CE' },
  { bg: '#FFF0B8', accent: '#A16207' },
  { bg: '#FFD3E2', accent: '#BE185D' },
];

export default function ScrollCards({ children }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const box = root.current;
    const items = gsap.utils.toArray('.sc-item', box);
    const paint = (el, prop, value) => el?.style.setProperty(prop, value, 'important');

    items.forEach((item, i) => {
      const { bg, accent } = THEMES[i % THEMES.length];
      paint(item.querySelector('article'), 'background', bg);
      paint(item.querySelector('.animate-gentle-float'), 'background', accent);
      paint(item.querySelector('.font-mono'), 'color', accent);
      paint(item.querySelector('article .border-t'), 'color', accent);
      paint(item.querySelector('article .border-t'), 'border-color', accent);
    });

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const side = () => (box.clientWidth + items[0].offsetWidth) / 2;

      gsap.set(items, { autoAlpha: 0, transformPerspective: 3000 });

      const tl = gsap.timeline({ repeat: -1 });
      tl.timeScale(1.8);

      items.forEach((el) => {
        tl.set(el, { autoAlpha: 1, rotationY: 0 })
          // right se entry
          .fromTo(el, { x: side }, { x: 0, duration: 1, ease: 'power2.out', immediateRender: false })
          // beech mein 180 flip
          .to(el, { rotationY: 90, duration: 0.5, ease: 'power1.in' }, '+=0.3')
          .set(el, { rotationY: -90 })
          .to(el, { rotationY: 0, duration: 0.5, ease: 'power1.out' })
          // left mein exit
          .to(el, { x: () => -side(), duration: 1, ease: 'power2.in' }, '+=0.3')
          .set(el, { autoAlpha: 0 });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={root}
      className="grid justify-items-center overflow-hidden py-4 motion-reduce:flex motion-reduce:gap-6 motion-reduce:overflow-x-auto"
    >
      {Children.map(children, (child) => (
        <div className="sc-item flex [grid-area:1/1]">{child}</div>
      ))}
    </div>
  );
}