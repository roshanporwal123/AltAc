// import { useLayoutEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const cards = [
//   ['discover', 'Discover', 'Try a skill with zero upfront cost and find what suits you.'],
//   ['learn', 'Learn', 'Practical lessons with mentors and a community beside you.'],
//   ['build', 'Build', 'Gain hands-on experience through partner company internships.'],
//   ['earn', 'Earn & Give Back', 'Contribute under 10%, only after you start earning.'],
// ];

// export default function Journey() {
//   const section = useRef(null);
//   const track = useRef(null);

//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia();

//     mm.add('(prefers-reduced-motion: no-preference)', () => {
//       const el = track.current;
//       const distance = () => el.scrollWidth - section.current.clientWidth;

//       const move = gsap.to(el, {
//         x: () => -distance(),
//         ease: 'none',
//         scrollTrigger: {
//           trigger: section.current,
//           start: 'top top',
//           end: () => `+=${distance()}`,
//           pin: true,
//           scrub: 1,
//           invalidateOnRefresh: true,
//         },
//       });

//       // image parallax
//       gsap.utils.toArray('.j-img').forEach((img) => {
//         gsap.fromTo(
//           img,
//           { xPercent: -8, scale: 1.2 },
//           {
//             xPercent: 8,
//             scale: 1.2,
//             ease: 'none',
//             scrollTrigger: {
//               trigger: img.parentElement,
//               containerAnimation: move,
//               start: 'left right',
//               end: 'right left',
//               scrub: true,
//             },
//           }
//         );
//       });

//       // entry animation
//       gsap.from('.j-title, .j-card', {
//         y: 80,
//         opacity: 0,
//         duration: 0.9,
//         stagger: 0.15,
//         ease: 'power3.out',
//         scrollTrigger: { trigger: section.current, start: 'top 70%' },
//       });
//     }, section);

//     return () => mm.revert();
//   }, []);

//   return (
//     <section ref={section} className="flex min-h-screen flex-col justify-center overflow-hidden bg-[#FFF7ED] pt-20 pb-8">
//       <h2 className="j-title mb-8 px-5 text-center font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#1C1917]">
//         Your <span className="text-[#C2410C]">AltAc journey.</span>
//       </h2>

//       <div className="overflow-hidden motion-reduce:overflow-x-auto">
//         <div ref={track} className="flex w-max gap-8 px-5 md:px-[10vw]">
//           {cards.map(([img, title, text], i) => (
//             <article key={title} className="j-card relative h-[60vh] w-[85vw] shrink-0 overflow-hidden rounded-3xl bg-[#7C2D12] shadow-xl md:w-[60vw] lg:w-[45vw]">
//               <img
//                 src={`/images/${img}.jpg`}
//                 alt={title}
//                 className="j-img absolute inset-0 h-full w-full object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
//               <div className="absolute bottom-0 p-8 text-white">
//                 <span className="text-4xl font-bold text-[#FDBA74]">0{i + 1}</span>
//                 <h3 className="mt-2 font-display text-3xl font-semibold">{title}</h3>
//                 <p className="mt-2 max-w-md">{text}</p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  ['discover', 'Discover', 'Try a skill with zero upfront cost and find what suits you.'],
  ['learn', 'Learn', 'Practical lessons with mentors and a community beside you.'],
  ['build', 'Build', 'Gain hands-on experience through partner company internships.'],
  ['earn', 'Earn & Give Back', 'Contribute under 10%, only after you start earning.'],
];

export default function Journey() {
  const section = useRef(null);
  const stage = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.j-item');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const state = { turn: 0, f0: 0, f1: 0, f2: 0, f3: 0 };

      const render = () => {
        items.forEach((el, i) => {
          const focus = state[`f${i}`]; // 0 = gol ghere mein, 1 = beech mein
          const angle = ((-90 + (i + state.turn) * 90) * Math.PI) / 180;
          const rx = (stage.current.offsetWidth - el.offsetWidth) / 2;
          const ry = (stage.current.offsetHeight - el.offsetHeight) / 2;

          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: Math.cos(angle) * rx * (1 - focus),
            y: Math.sin(angle) * ry * (1 - focus),
            scale: 0.85 + 0.65 * focus,
            zIndex: Math.round(focus * 10) + 1,
          });
        });
      };

      render();
      window.addEventListener('resize', render);

      if (!reduce) {
        const tl = gsap.timeline({ paused: true, repeat: -1, onUpdate: render });
        tl.timeScale(1.5);
        const ease = 'power2.inOut';

        cards.forEach((_, i) => {
          tl.to(state, { [`f${i}`]: 1, duration: 0.9, ease })
            .to(state, { [`f${i}`]: 0, duration: 0.8, ease }, '+=1.8')
            .to(state, { turn: '+=1', duration: 1, ease });
        });

        // section screen par ho tabhi chale
        ScrollTrigger.create({
          trigger: section.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        });
      }

      return () => window.removeEventListener('resize', render);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="flex h-screen min-h-[600px] flex-col overflow-hidden bg-[#FFF7ED] pt-24 pb-10">
      <h2 className="mb-6 px-5 text-center font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#1C1917]">
        Your <span className="text-[#C2410C]">AltAc journey.</span>
      </h2>

      <div ref={stage} className="relative mx-auto w-[92%] max-w-6xl flex-1">
        {cards.map(([img, title, text], i) => (
          <article key={title} className="j-item absolute left-1/2 top-1/2 h-[30%] w-[58%] overflow-hidden rounded-2xl bg-[#7C2D12] shadow-xl md:h-[36%] md:w-[30%]">
            <img
              src={`/images/${img}.jpg`}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-0 p-3 text-white md:p-4">
              <span className="text-sm font-bold text-[#FDBA74] md:text-lg">0{i + 1}</span>
              <h3 className="font-display text-base font-semibold md:text-xl">{title}</h3>
              <p className="hidden text-xs md:block">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}