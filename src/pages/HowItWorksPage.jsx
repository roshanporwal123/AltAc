// import { useEffect, useRef, useState } from 'react';
// import { ArrowRight } from 'lucide-react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import TimelineHelixScene from '../components/three/TimelineHelixScene.jsx';
// import MagneticButton from '../components/ui/MagneticButton.jsx';
// import PageMeta from '../components/ui/PageMeta.jsx';
// import { HOW_IT_WORKS_STEPS } from '../data/siteData.js';
// import { prefersReducedMotion } from '../three/webglUtils.js';

// gsap.registerPlugin(ScrollTrigger);

// export default function HowItWorksPage() {
//   const [activeStep, setActiveStep] = useState(0);
//   const pageRef = useRef(null);
//   const stepRefs = useRef([]);

//   useEffect(() => {
//     const observers = [];
//     stepRefs.current.forEach((el, idx) => {
//       if (!el) return;
//       const obs = new IntersectionObserver(
//         (entries) => {
//           entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//               setActiveStep(idx);
//             }
//           });
//         },
//         { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
//       );
//       obs.observe(el);
//       observers.push(obs);
//     });
//     return () => observers.forEach((o) => o.disconnect());
//   }, []);

//   useEffect(() => {
//     if (prefersReducedMotion() || !pageRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.from('.hiw-hero-in', {
//         y: 22,
//         opacity: 0,
//         duration: 0.75,
//         stagger: 0.1,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//       });

//       gsap.utils.toArray('.hiw-step-card').forEach((card) => {
//         gsap.from(card, {
//           y: 30,
//           opacity: 0,
//           duration: 0.72,
//           ease: 'power2.out',
//           clearProps: 'transform,opacity',
//           scrollTrigger: {
//             trigger: card,
//             start: 'top 86%',
//             once: true,
//           },
//         });
//       });
//     }, pageRef);
//     return () => ctx.revert();
//   }, []);

//   const jumpToStep = (idx) => {
//     setActiveStep(idx);
//     const el = stepRefs.current[idx];
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth', block: 'center' });
//     }
//   };

//   const progressRatio = (activeStep + 1) / HOW_IT_WORKS_STEPS.length;

//   return (
//     <div
//       ref={pageRef}
//       className="relative min-h-screen bg-gradient-to-br from-[#0F172A] via-[#121D3E] to-[#172554] text-white pt-24 sm:pt-28 pb-24 overflow-hidden"
//     >
//       <PageMeta
//         title="How It Works – AltAc by Parallel"
//         description="Follow the 6-step journey from exploring your curiosity and enrolling for free to earning through internships, roles, or freelancing and transparent Guru Dakshina."
//       />

//       <div
//         aria-hidden="true"
//         className="blob-drift-a absolute -top-24 -left-16 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(49,95,234,0.28),transparent_70%)] pointer-events-none"
//       />
//       <div
//         aria-hidden="true"
//         className="blob-drift-b absolute top-1/3 -right-24 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(115,87,232,0.22),transparent_70%)] pointer-events-none"
//       />
//       <div aria-hidden="true" className="absolute inset-0 grid-dark opacity-70 pointer-events-none" />

//       <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
//         <div className="max-w-3xl mb-14 sm:mb-16">
//           <p className="hiw-hero-in text-sm font-medium text-[#62C9F5] mb-3">
//             The Six-Step Journey
//           </p>
//           <h1 className="hiw-hero-in font-display font-semibold tracking-tight leading-[1.06] text-[clamp(2.4rem,5vw,4rem)] text-white">
//             From Curiosity to <span className="text-gradient-dark">Career.</span>
//           </h1>
//           <p className="hiw-hero-in mt-5 text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-[58ch]">
//             Every milestone is engineered around clarity, hands-on mentorship, and shared outcomes. No surprise tuition bills, no rushed theory.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
//           {/* Pinned Sticky 3D Journey Helix */}
//           <aside className="lg:col-span-5 lg:sticky lg:top-28">
//             <div className="rounded-3xl overflow-hidden border border-[#62C9F5]/22 bg-[#0F172A]/85 p-5 shadow-[0_28px_60px_-28px_rgba(15,23,42,0.88)]">
//               <div className="flex items-center justify-between gap-4 pb-4 hairline-dark-b text-xs">
//                 <span className="font-mono tabular-nums text-[#62C9F5] font-medium">
//                   Step 0{activeStep + 1} / 06
//                 </span>
//                 <span className="text-[#CBD5E1] truncate font-medium">
//                   {HOW_IT_WORKS_STEPS[activeStep].title}
//                 </span>
//               </div>

//               <div className="relative h-[320px] sm:h-[400px] lg:h-[440px] w-full">
//                 <TimelineHelixScene activeStep={activeStep} />
//               </div>

//               <div className="pt-4 hairline-dark-t grid grid-cols-6 gap-2" role="tablist" aria-label="Select journey step">
//                 {HOW_IT_WORKS_STEPS.map((item, idx) => {
//                   const isActive = idx === activeStep;
//                   return (
//                     <button
//                       key={item.step}
//                       type="button"
//                       role="tab"
//                       aria-selected={isActive}
//                       onClick={() => jumpToStep(idx)}
//                       className={`py-2 rounded-lg font-mono tabular-nums text-xs font-medium transition-all cursor-pointer ${
//                         isActive
//                           ? 'bg-gradient-to-r from-[#315FEA] to-[#7357E8] text-white shadow-[0_0_16px_rgba(98,201,245,0.42)]'
//                           : idx < activeStep
//                             ? 'bg-[#172554] text-[#62C9F5] border border-[#62C9F5]/30 hover:bg-[#315FEA]/35'
//                             : 'bg-[#172554]/55 text-[#94A3B8] border border-white/10 hover:text-white hover:border-[#62C9F5]/35'
//                       }`}
//                     >
//                       {item.step}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </aside>

//           {/* Animated Connecting Spine Line & 6 Sequential Steps */}
//           <div className="lg:col-span-7 relative pl-8 sm:pl-12">
//             <div
//               aria-hidden="true"
//               className="absolute left-3 sm:left-4 top-2 bottom-2 w-[3px] bg-white/12 rounded-full"
//             />
//             <div
//               aria-hidden="true"
//               className="absolute left-3 sm:left-4 top-2 bottom-2 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#62C9F5] via-[#315FEA] to-[#7357E8] shadow-[0_0_14px_rgba(98,201,245,0.55)] transition-transform duration-500 ease-out"
//               style={{ transform: `scaleY(${progressRatio})` }}
//             />

//             <div className="space-y-8 sm:space-y-10">
//               {HOW_IT_WORKS_STEPS.map((item, idx) => {
//                 const isActive = idx === activeStep;
//                 const isReached = idx <= activeStep;
//                 return (
//                   <article
//                     key={item.step}
//                     ref={(el) => {
//                       stepRefs.current[idx] = el;
//                     }}
//                     onClick={() => setActiveStep(idx)}
//                     className={`hiw-step-card surface-glow-host card-dark relative rounded-2xl p-6 sm:p-8 cursor-pointer overflow-hidden ${
//                       isActive
//                         ? '!bg-[#172554]/92 !border-[#62C9F5]/75 shadow-[0_24px_56px_-22px_rgba(49,95,234,0.48)]'
//                         : ''
//                     }`}
//                   >
//                     <div className="card-glow-overlay-dark" aria-hidden="true" />
//                     <span
//                       aria-hidden="true"
//                       className={`absolute -left-[26px] sm:-left-[38px] top-8 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
//                         isActive
//                           ? 'bg-[#62C9F5] border-white shadow-[0_0_0_5px_rgba(98,201,245,0.28),0_0_18px_rgba(98,201,245,0.75)] scale-110'
//                           : isReached
//                             ? 'bg-[#315FEA] border-[#62C9F5]'
//                             : 'bg-[#0F172A] border-white/25'
//                       }`}
//                     />

//                     <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
//                       <span className="font-mono tabular-nums text-sm font-medium text-[#62C9F5]">
//                         Step {item.step}
//                       </span>
//                       <span className="text-xs text-[#B8A9FF] font-medium">{item.highlight}</span>
//                     </div>

//                     <h2 className="relative z-10 font-display text-2xl sm:text-[1.7rem] font-semibold text-white leading-snug">
//                       {item.title}
//                     </h2>

//                     <p className="relative z-10 mt-3 text-base text-[#E2E8F0] leading-relaxed">
//                       {item.summary}
//                     </p>

//                     <p className="relative z-10 mt-3 text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
//                       {item.detail}
//                     </p>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-24 rounded-3xl border border-[#62C9F5]/22 bg-gradient-to-br from-[#172554] via-[#121D3E] to-[#0F172A] p-8 sm:p-12 text-center shadow-[0_28px_60px_-30px_rgba(0,0,0,0.65)]">
//           <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold text-white">
//             Ready to take <span className="text-gradient-dark">Step 01?</span>
//           </h2>
//           <p className="mt-3 text-base text-[#CBD5E1] max-w-xl mx-auto leading-relaxed">
//             Explore our sample learning tracks or connect with our team to ask anything about the Gurukul model and Guru Dakshina structure.
//           </p>
//           <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
//             <MagneticButton to="/courses" variant="primary">
//               Explore Courses
//               <ArrowRight className="w-4 h-4" />
//             </MagneticButton>
//             <MagneticButton to="/contact" variant="secondary-dark">
//               Contact Us
//             </MagneticButton>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


  // useLayoutEffect(() => {
  //   document.title = "How It Works | AltAc by Parallel";
  //   const mm = gsap.matchMedia(root);
  //   mm.add({ wide: "(min-width: 768px)", ok: "(prefers-reduced-motion: no-preference)", all: "all" }, ({ conditions: c }) => {
  //     if (!c.ok) { morph.current.v = 1; return; }
  //     const scrub = (trigger, extra) => ({ trigger, start: "top top", end: "bottom top", scrub: 1, ...extra });

  //     gsap.from(".hero .word", { yPercent: 120, rotateX: -80, stagger: 0.12, duration: 1, ease: "power4.out" });
  //     gsap.to(hero.current, { v: 1, scrollTrigger: scrub(".hero") });
  //     gsap.to(".hero-text", { y: -120, opacity: 0, scrollTrigger: scrub(".hero") });

  //     if (c.wide) {
  //       const slide = gsap.to(".track", {
  //         xPercent: -75, ease: "none",
  //         scrollTrigger: { trigger: ".journey", pin: true, scrub: 1, end: "+=3000" },
  //       });
  //       const at = { trigger: ".journey", start: "top top", end: "+=3000", scrub: 1 };
  //       gsap.timeline({ scrollTrigger: at })
  //         .to(".journey", { backgroundColor: "#FFEDD5" })
  //         .to(".journey", { backgroundColor: "#FFFFFF" })
  //         .to(".journey", { backgroundColor: "#FDE4CF" });
  //       gsap.fromTo(".path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: at });
  //       gsap.utils.toArray(".stage").forEach((stage) => {
  //         gsap.fromTo(stage.querySelector(".cube"), { rotateY: -120, rotateX: 30, scale: 0.5 }, {
  //           rotateY: 210, rotateX: -20, scale: 1.1, ease: "none",
  //           scrollTrigger: { trigger: stage, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
  //         });
  //       });
  //     } else {
  //       gsap.utils.toArray(".cube").forEach((cube) =>
  //         gsap.to(cube, { rotateY: 220, scrollTrigger: { trigger: cube, scrub: true } }));
  //     }

  //     gsap.timeline({ scrollTrigger: { trigger: ".morph", pin: true, scrub: 1, end: "+=2000" } })
  //       .to(morph.current, { v: 1, duration: 4 }, 0)
  //       .from(".reveal", { opacity: 0, x: -60, stagger: 0.8 }, 0.5);

  //     const guru = gsap.timeline({ scrollTrigger: { trigger: ".guru", pin: true, scrub: 1, end: "+=1800" } });
  //     guru.from(".orb", { z: -900, opacity: 0, rotateY: 90, stagger: 0.3 })
  //       .to(".camera", { scale: 1.2, rotateY: 12 })
  //       .from(".thought", { y: 80, opacity: 0, stagger: 0.4 }, "<")
  //       .to(".camera", { scale: 0.85, rotateY: -8 });

  //     const eco = { trigger: ".eco", start: "top 80%", end: "center center", scrub: 1 };
  //     gsap.from(".node", { left: "50%", top: "50%", scale: 0, scrollTrigger: eco });
  //     gsap.fromTo(".link", { strokeDashoffset: 1 }, { strokeDashoffset: 0, scrollTrigger: eco });

  //     gsap.timeline({ scrollTrigger: { trigger: ".portal", pin: true, scrub: 1, end: "+=1500" } })
  //       .fromTo(".ring", { scale: 0.1, opacity: 0 }, { scale: 5, opacity: 1, stagger: 0.2, duration: 2 })
  //       .from(".cta", { scale: 2.2, opacity: 0, duration: 1 }, 1);
  //   });
  //   return () => mm.revert();
  // }, []);
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import AltScene from "../components/three/AltScene.jsx";
import HowExtras from "../components/ui/HowExtras.jsx";
import { CircleReveal, CurtainReveal, DiagonalReveal, HorizontalReveal, LayeredReveal, ZoomReveal, ParallaxImage, isLowPower } from "../components/ui/Reveals.jsx";

const IDS = {
  hero: "1522202176988-66273c2fd55f",
  discover: "1516321318423-f06f85e504b3",
  learn: "1523240795612-9a054b0db644",
  build: "1498050108023-c5249f4df085",
  earn: "1521737604893-d14cc237f11d",
  "giveback-1": "1531482615713-2afd69097998",
  "giveback-2": "1529156069898-49953e39b3ac",
  final: "1517245386807-bb43f82c33c4",
  "footer-strip": "1461749280684-dccba630e2f6",
};
const img = (name) => `https://images.unsplash.com/photo-${IDS[name]}?auto=format&fit=crop&w=1400&q=75`;

const SECTIONS = [
  ["Discover", "Discover What Inspires You.", "Explore technologies and find the path that excites you.", ["Explore fields", "Find your interest"], CircleReveal, "discover", "aspect-square"],
  ["Learn", "Learn Beyond the Classroom.", "Learn, code and collaborate with people around you.", ["Guided practice", "Team learning"], CurtainReveal, "learn", "aspect-[4/3]"],
  ["Build", "Turn Knowledge Into Real Experience.", "Apply your skills by building real-world projects.", ["Real projects", "Feedback", "Portfolio"], DiagonalReveal, "build", "aspect-[4/3]"],
  ["Earn", "Build Skills. Create Opportunities.", "Prepare for jobs, paid internships and freelance work.", ["Interview preparation", "Freelancing skills"], HorizontalReveal, "earn", "aspect-[4/3]"],
];

const Words = ({ text }) => text.split(" ").map((w, i) => (
  <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
    <span className="word inline-block">{w}</span>
  </span>
));

export default function HowItWorksPage() {
  const root = useRef(null);

  useLayoutEffect(() => {
    document.title = "How It Works | AltAc by Parallel";
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline()
        .from(".hero .word", { yPercent: 120, rotate: 5, stagger: 0.09, duration: 1, ease: "power4.out" }, 0.5)
        .from(".hero-sub", { opacity: 0, y: 30 }, "-=0.4");

      gsap.utils.toArray(".copy").forEach((el) =>
        gsap.from(el.children, {
          y: 50, opacity: 0, stagger: 0.15, duration: 0.9,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        }));

      // images right, left, right, left
      gsap.utils.toArray(".slide").forEach((el) =>
        gsap.from(el, {
          x: Number(el.dataset.from), opacity: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: el.parentElement, start: "top 75%", toggleActions: "play none none reverse" },
        }));

      gsap.to(".blob", { y: -30, x: 20, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(".ten", { strokeDasharray: "0 100" }, { strokeDasharray: "10 90", duration: 2, scrollTrigger: { trigger: ".ten", start: "top 85%", once: true } });
      gsap.fromTo(".dot", { y: 0, opacity: 1 }, { y: -140, opacity: 0, duration: 4, ease: "none", stagger: { each: 0.25, repeat: -1 } });
    });

    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const move = (e) => gsap.to(".mouse", { x: (e.clientX / window.innerWidth - 0.5) * 30, y: (e.clientY / window.innerHeight - 0.5) * 30, duration: 1 });
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });

    return () => mm.revert();
  }, []);

  return (
    <main ref={root} className="overflow-x-hidden bg-[#FFF9F0] text-[#22231D]">
      <section className="hero relative flex h-screen min-h-[600px] items-center justify-center px-4 text-center">
        <DiagonalReveal src={img("hero")} alt="Students learning together" eager duration={2} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#22231D]/85 via-[#22231D]/55 to-orange-900/40" />
        {!isLowPower() && <div className="pointer-events-none absolute inset-0 opacity-40"><AltScene type="hero" /></div>}
        <div className="relative max-w-5xl text-white">
          <h1 className="font-serif text-4xl font-bold md:text-7xl" style={{ color: "#fff" }}><Words text="Every Great Journey Begins With Curiosity." /></h1>
          <p className="hero-sub mx-auto mt-6 max-w-2xl text-lg">Discover a new way to learn, build real-world skills and create your future.</p>
        </div>
      </section>

      {SECTIONS.map(([label, title, text, points, Image, file, ratio], i) => (
        <section key={label} className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-5 md:py-32">
          <span aria-hidden className="blob absolute right-10 top-10 h-24 w-24 rounded-full bg-gradient-to-br from-orange-300 to-[#F97316] opacity-60 blur-xl" />
          <div className={`copy md:col-span-2 ${i % 2 ? "md:order-2" : ""}`}>
            <p className="font-semibold uppercase tracking-widest text-[#F97316]">0{i + 1} {label}</p>
            <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">{title}</h2>
            <p className="mt-4 text-lg text-stone-600">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {points.map((p) => <span key={p} className="rounded-full bg-white px-4 py-2 text-sm shadow">{p}</span>)}
            </div>
          </div>
          <div className="slide md:col-span-3" data-from={i % 2 ? -200 : 200}>
            <Image src={img(file)} alt={title} className={`relative rounded-[2rem] shadow-2xl ${ratio}`} />
          </div>
        </section>
      ))}

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <LayeredReveal back={{ src: img("giveback-1"), alt: "Team working on laptops" }} front={{ src: img("giveback-2"), alt: "Friends celebrating together" }} />
        <div className="copy">
          <h2 className="font-serif text-4xl font-bold md:text-5xl">Success Is Better When Shared.</h2>
          <p className="mt-5 text-lg text-stone-600">Begin learning without upfront fees. Once our training helps you earn through a job, paid internship or freelance work, contribute through our capped Modern Guru Dakshina model of up to 10%, according to applicable terms.</p>
          <svg viewBox="0 0 40 40" className="mt-8 w-44" role="img" aria-label="Up to 10 percent">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#FED7AA" strokeWidth="4" />
            <circle className="ten" cx="20" cy="20" r="16" fill="none" stroke="#F97316" strokeWidth="4" pathLength="100" strokeDasharray="10 90" strokeLinecap="round" transform="rotate(-90 20 20)" />
            <text x="20" y="22.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#22231D">≤10%</text>
          </svg>
        </div>
      </section>

      <HowExtras />

      <section className="relative flex min-h-[85vh] items-center justify-center px-4 text-center text-white">
        <ZoomReveal src={img("final")} alt="People planning their future" duration={1.8} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#22231D]/90 to-orange-900/50" />
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} aria-hidden className="dot absolute h-2 w-2 rounded-full bg-orange-200 motion-reduce:hidden" style={{ left: `${(i * 37) % 100}%`, bottom: `${(i * 13) % 40}%` }} />
        ))}
        <div className="copy mouse relative">
          <h2 className="font-serif text-4xl font-bold md:text-7xl" style={{ color: "#fff" }}>Your Future Starts With One Step.</h2>
          <p className="mt-5 text-lg">Bring your curiosity. Build your skills. Create your future.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/courses" className="rounded-full bg-[#F97316] px-8 py-4 font-semibold transition hover:scale-105">Explore Courses</Link>
            <Link to="/contact" className="rounded-full border-2 border-white px-8 py-4 font-semibold transition hover:scale-105">Start Your Journey</Link>
          </div>
        </div>
      </section>

      <ParallaxImage src={img("footer-strip")} alt="" className="relative h-48 md:h-72" />
    </main>
  );
}