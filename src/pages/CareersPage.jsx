// import { useEffect, useRef } from 'react';
// import { ArrowRight, Briefcase, Compass, Globe, Laptop, Users } from 'lucide-react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import MagneticButton from '../components/ui/MagneticButton.jsx';
// import TiltCard from '../components/ui/TiltCard.jsx';
// import PageMeta from '../components/ui/PageMeta.jsx';
// import { CAREER_PATHWAYS } from '../data/siteData.js';
// import { prefersReducedMotion } from '../three/webglUtils.js';

// gsap.registerPlugin(ScrollTrigger);

// const PATHWAY_ICONS = [Briefcase, Globe, Laptop, Compass, Users];

// export default function CareersPage() {
//   const pageRef = useRef(null);

//   useEffect(() => {
//     if (prefersReducedMotion() || !pageRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.from('.careers-hero-in', {
//         y: 24,
//         opacity: 0,
//         duration: 0.8,
//         stagger: 0.1,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//       });

//       gsap.from('.career-card-reveal', {
//         y: 34,
//         opacity: 0,
//         duration: 0.78,
//         stagger: 0.1,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//         scrollTrigger: {
//           trigger: '.careers-grid',
//           start: 'top 84%',
//           once: true,
//         },
//       });
//     }, pageRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <div ref={pageRef} className="careers-page relative min-h-screen bg-[#FFF7ED] text-[#1C1917] overflow-hidden">
//       <PageMeta
//         title="Career Opportunities – AltAc by Parallel"
//         description="Discover how AltAc by Parallel connects learners to paid internships, full-time roles, freelancing, hands-on industry experience, and long-term career mentorship."
//       />

//       {/* White Hero Section */}
//       <section className="relative bg-gradient-to-b from-[#FFF7ED] via-[#FFF7ED] to-[#FFEDD5] pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden">
//         <div
//           aria-hidden="true"
//           className="blob-drift-a absolute -top-24 -right-24 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.16),transparent_70%)] pointer-events-none"
//         />
//         <div
//           aria-hidden="true"
//           className="blob-drift-b absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(194,65,12,0.10),transparent_70%)] pointer-events-none"
//         />
//         <div aria-hidden="true" className="absolute inset-0 grid-light opacity-70 pointer-events-none" />

//         <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
//           <div className="max-w-3xl">
//             <p className="careers-hero-in text-sm font-medium text-[#C2410C] mb-3">
//               Tailored Career Pathways
//             </p>
//             <h1 className="careers-hero-in font-display font-semibold tracking-tight leading-[1.06] text-[clamp(2.4rem,5vw,4rem)] text-[#1C1917]">
//               Where Skills Turn Into <span className="text-[#C2410C]">Real Careers.</span>
//             </h1>
//             <p className="careers-hero-in mt-5 text-base sm:text-lg text-[#292524] leading-relaxed max-w-[60ch]">
//               Every learner thrives differently. Whether your strength points toward a high-growth full-time team, a compensated internship, or independent freelancing, we build the bridge with you.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Light Blue Pathway Grid */}
//       <section className="relative bg-[#FFEDD5] py-16 sm:py-24">
//         <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
//           <div className="careers-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
//             {CAREER_PATHWAYS.map((pathway, idx) => {
//               const Icon = PATHWAY_ICONS[idx % PATHWAY_ICONS.length];
//               const spanClass =
//                 idx === 0
//                   ? 'lg:col-span-7'
//                   : idx === 1
//                     ? 'lg:col-span-5'
//                     : idx === 2
//                       ? 'lg:col-span-4'
//                       : idx === 3
//                         ? 'lg:col-span-4'
//                         : 'lg:col-span-4 md:col-span-2';

//               return (
//                 <TiltCard key={pathway.id} maxTilt={4} className={`career-card-reveal ${spanClass}`}>
//                   <section id={pathway.id} className="surface-glow-host card-light h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between overflow-hidden relative">
//                     <div className="card-glow-overlay" aria-hidden="true" />
//                     <div className="relative z-10">
//                       <div className="flex items-center justify-between gap-4 mb-6">
//                         <span className="font-mono tabular-nums text-sm font-medium text-[#C2410C]">
//                           {pathway.index}.
//                         </span>
//                         <span className="animate-gentle-float inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#FFEDD5] border border-[#C2410C]/15 text-[#C2410C]">
//                           <Icon className="w-5 h-5" aria-hidden="true" />
//                         </span>
//                       </div>

//                       <h2 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#1C1917] leading-snug">
//                         {pathway.title}
//                       </h2>

//                       <p className="mt-2 text-sm font-medium text-[#7C2D12]">{pathway.tagline}</p>

//                       <p className="mt-4 text-sm sm:text-[15px] text-[#292524] leading-relaxed">
//                         {pathway.description}
//                       </p>

//                       <ul className="mt-6 pt-5 hairline-light-t space-y-2.5 text-sm text-[#292524]">
//                         {pathway.highlights.map((item) => (
//                           <li key={item} className="leading-relaxed">
//                             <span className="text-[#9A3412] font-bold mr-2" aria-hidden="true">·</span>
//                             {item}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div className="relative z-10 mt-8">
//                       <MagneticButton to={pathway.ctaTarget} variant={idx < 2 ? 'primary' : 'secondary'}>
//                         {pathway.ctaLabel}
//                         <ArrowRight className="w-4 h-4" />
//                       </MagneticButton>
//                     </div>
//                   </section>
//                 </TiltCard>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Pure White Wrapper around Midnight Navy Partner Band */}
//       <section className="relative bg-[#FFF7ED] py-16 sm:py-24">
//         <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
//           <div className="career-card-reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7C2D12] via-[#FFF7ED] to-[#1C1917] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_28px_60px_-28px_rgba(124,45,18,0.12)]">
//             <div aria-hidden="true" className="absolute inset-0 grid-light opacity-50 pointer-events-none" />
//             <div
//               aria-hidden="true"
//               className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(194,65,12,0.10),transparent_70%)] pointer-events-none"
//             />
//             <div className="relative z-10 lg:col-span-8">
//               <p className="text-sm font-medium text-[#C2410C] mb-2">Shared Outcomes</p>
//               <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
//                 Looking to host interns or mentor the next wave of builders?
//               </h2>
//               <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
//                 Partner companies and industry mentors are central to our Gurukul tradition. Reach out to collaborate on real project briefs, paid internship cohorts, or guest mentorship sessions.
//               </p>
//             </div>
//             <div className="relative z-10 lg:col-span-4 flex lg:justify-end">
//               <MagneticButton to="/contact" variant="primary">
//                 Partner With Us
//                 <ArrowRight className="w-4 h-4" />
//               </MagneticButton>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, BookOpen, Hammer, Users, ArrowUpRight } from "lucide-react";
import PageMeta from "../components/ui/PageMeta.jsx";

gsap.registerPlugin(ScrollTrigger);

const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;
const P = {
  team: "1522202176988-66273c2fd55f", office: "1521737604893-d14cc237f11d", laptops: "1531482615713-2afd69097998",
  meet: "1517245386807-bb43f82c33c4", code: "1498050108023-c5249f4df085", screen: "1461749280684-dccba630e2f6",
  study: "1523240795612-9a054b0db644", friends: "1529156069898-49953e39b3ac", learn: "1516321318423-f06f85e504b3",
};
const WHY = [
  [BookOpen, "Learn Without Limits", "Explore new tools and keep growing through curiosity and practice.", P.learn],
  [Hammer, "Build Real Projects", "Turn ideas into work that learners can actually use.", P.code],
  [Users, "Grow Together", "Share knowledge, give feedback and improve as a team.", P.friends],
];
const CULTURE = ["Freedom to Experiment", "Collaboration Over Competition", "Continuous Learning", "Innovation Through Action"];
const GALLERY = [
  [P.team, "Team collaboration", "md:col-span-2 md:row-span-2"], [P.screen, "Developers coding", ""],
  [P.meet, "Brainstorming session", "md:row-span-2"], [P.study, "Creative learning environment", ""],
  [P.office, "Team discussion", "md:col-span-2"], [P.laptops, "Project building", "md:col-span-2"],
];
// title, department, type, mode, level, description
const JOBS = [
  ["MERN Stack Developer", "Development", "Full-time", "Hybrid", "1-2 years", "Build features with MongoDB, Express, React and Node."],
  ["Frontend Developer", "Development", "Full-time", "Remote", "0-2 years", "Create responsive and accessible React interfaces."],
  ["Backend Developer", "Development", "Full-time", "Hybrid", "1-3 years", "Design APIs and reliable data models."],
  ["Python Developer", "Development", "Full-time", "Remote", "1-2 years", "Write services and automation in Python."],
  ["UI/UX Designer", "Design", "Full-time", "Hybrid", "1-2 years", "Design simple learning experiences."],
  ["Digital Marketing Intern", "Marketing", "Internship", "Remote", "Fresher", "Support campaigns, SEO and social media."],
  ["Content Creator", "Marketing", "Part-time", "Remote", "0-1 year", "Create posts and videos about learning."],
  ["Business Development Intern", "Business", "Internship", "Hybrid", "Fresher", "Help research and build partnerships."],
];
const FILTERS = ["All Positions", "Development", "Design", "Marketing", "Internships"];
const STEPS = ["Apply Online", "Initial Conversation", "Skill Assessment", "Meet The Team", "Welcome Aboard"];
const BTN = "inline-flex items-center gap-2 rounded-full bg-[#C2300B] px-7 py-3 font-semibold text-white transition hover:scale-105";
const H2 = "title text-4xl font-bold md:text-6xl";
const WHITE = { color: "#fff" };
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const CSS = `
  .grad{background-size:300% 300%;animation:grad 8s ease infinite alternate}
  @keyframes grad{to{background-position:100% 100%}}
  @media(prefers-reduced-motion:reduce){.grad{animation:none}}
  main>section:not(:first-of-type){position:relative}
  main>section:nth-of-type(2){background:#FBF7F2;box-shadow:0 0 0 100vmax #FBF7F2;clip-path:inset(0 -100vmax)}
  main>section:nth-of-type(4){background:#EAF2FB;box-shadow:0 0 0 100vmax #EAF2FB;clip-path:inset(0 -100vmax)}
  main>section:nth-of-type(5){background:#fff;border-block:6px solid #C2300B}
  main>section:nth-of-type(6){background:#FFEBD6;box-shadow:0 0 0 100vmax #FFEBD6;clip-path:inset(0 -100vmax)}
`;

const Words = ({ text }) => text.split(" ").map((w, i) => (
  <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
    <span className="word inline-block">{w}</span>
  </span>
));

const Photo = ({ id, alt, className = "", eager }) => (
  <div className={`clip overflow-hidden ${className}`}>
    <img src={img(id)} alt={alt} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
  </div>
);

const Floats = () => ["left-[8%] top-32", "right-[10%] top-44", "left-[18%] bottom-16"].map((pos, i) => (
  <span key={pos} aria-hidden className={`float absolute h-14 w-14 border border-white/40 bg-gradient-to-br from-orange-300/80 to-sky-400/60 shadow-2xl ${pos} ${i === 1 ? "rounded-full" : "rounded-2xl"}`} />
));

export default function CareersPage() {
  const root = useRef(null);
  const [filter, setFilter] = useState("All Positions");
  const [query, setQuery] = useState("");
  const jobs = JOBS.filter(([title, dept, type]) =>
    (filter === "All Positions" || dept === filter || (filter === "Internships" && type === "Internship")) &&
    `${title} ${dept}`.toLowerCase().includes(query.trim().toLowerCase()));

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add({ wide: "(min-width: 768px)", ok: "(prefers-reduced-motion: no-preference)", all: "all" }, ({ conditions: c }) => {
      if (!c.ok) return;
      const show = (el, from, extra = {}) =>
        gsap.from(el, {
          opacity: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity,filter",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }, ...from, ...extra,
        });
      const all = (s) => gsap.utils.toArray(s);

      // Hero
      gsap.from(".hero .par", { filter: "blur(20px)", duration: 1.5 });
      gsap.from(".hero .word", { rotateX: -100, yPercent: 60, opacity: 0, transformOrigin: "bottom", stagger: 0.08, duration: 0.9, ease: "back.out(1.7)" });
      gsap.to(".float", { y: -30, rotation: 180, duration: 4, stagger: 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(".dot", { y: 0, opacity: 1 }, { y: -160, opacity: 0, duration: 4, stagger: { each: 0.3, repeat: -1 } });

      // Headings
      all(".title").forEach((el) =>
        gsap.from(el.querySelectorAll(".word"), { yPercent: 100, skewY: 12, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: el, start: "top 90%", once: true } }));

      // Photos left/right
      all(".clip:not(.par)").forEach((el, i) => show(el, { x: c.wide ? (i % 2 ? 90 : -90) : 0, y: 40, rotate: i % 2 ? 4 : -4, scale: 0.9 }));

      // Cards pop
      all(".rise").forEach((el, i) => show(el, { scale: 0.6, y: 50 }, { ease: "back.out(1.8)", delay: (i % 4) * 0.1 }));
      gsap.to(".drift", { y: -12, duration: 2, stagger: 0.3, repeat: -1, yoyo: true, ease: "sine.inOut" });

      // Parallax
      all(".par").forEach((el) =>
        gsap.fromTo(el, { yPercent: -6, scale: 1.15 }, { yPercent: 6, scale: 1.15, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } }));

      // Timeline
      gsap.timeline({ scrollTrigger: { trigger: ".timeline", start: "top 70%", once: true } })
        .from(".line", { [c.wide ? "scaleX" : "scaleY"]: 0, transformOrigin: "left top", duration: 1.5 })
        .from(".step", { scale: 0, rotate: -90, opacity: 0, stagger: 0.25, ease: "back.out(2)" }, 0.2);
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => gsap.from(".job", { rotateX: -70, y: 40, opacity: 0, transformPerspective: 800, stagger: 0.08, duration: 0.7, clearProps: "transform,opacity" }), root);
    return () => ctx.revert();
  }, [filter, query]);

  return (
    <main ref={root} className="overflow-hidden bg-[#FBF7F2] text-[#22231D]">
      <PageMeta title="Careers | AltAc by Parallel" description="Explore sample opportunities at AltAc by Parallel." />
      <style>{CSS}</style>

      <section className="hero relative flex min-h-screen items-center justify-center px-5 pt-24 text-center">
        <div className="absolute inset-0"><Photo id={P.team} alt="Technology team working together" eager className="par h-full w-full" /></div>
        <div className="grad absolute inset-0 bg-gradient-to-br from-[#22231D]/90 via-[#7c2d12]/70 to-[#1e3a8a]/80" />
        <Floats />
        {Array.from({ length: 14 }, (_, i) => <span key={i} aria-hidden className="dot absolute h-1.5 w-1.5 rounded-full bg-orange-200 motion-reduce:hidden" style={{ left: `${(i * 41) % 100}%`, bottom: `${(i * 17) % 35}%` }} />)}
        <div className="relative max-w-5xl text-white">
          <h1 className="text-4xl font-bold md:text-7xl" style={WHITE}><Words text="Build Something Meaningful. Grow Beyond Limits." /></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg">At AltAc by Parallel, we believe in curiosity, creativity and learning by doing. Join us to shape the future of accessible technology education.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={() => go("positions")} className={BTN}>Explore Opportunities</button>
            <button onClick={() => go("why")} className="rounded-full border-2 border-white px-7 py-3 font-semibold">Why Join Us?</button>
          </div>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-6xl scroll-mt-24 space-y-16 px-5 py-24">
        <h2 className={H2}><Words text="Why Work With Us?" /></h2>
        {WHY.map(([Icon, title, text, photo], i) => (
          <div key={title} className="grid items-center gap-8 md:grid-cols-2">
            <Photo id={photo} alt={title} className={`aspect-[4/3] rounded-[2rem] ${i % 2 ? "md:order-2" : ""}`} />
            <div className="rise grad rounded-[2rem] bg-gradient-to-r from-orange-400 via-[#C2300B] to-sky-500 p-[2px] shadow-xl">
              <div className="rounded-[calc(2rem-2px)] bg-white p-8">
                <Icon className="text-[#C2300B]" size={32} />
                <h3 className="mt-4 text-3xl font-bold">{title}</h3>
                <p className="mt-3 text-stone-600">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden px-5 py-32 text-white">
        <div className="absolute inset-0"><Photo id={P.office} alt="" className="par h-full w-full" /></div>
        <div className="absolute inset-0 bg-[#22231D]/80" />
        <div className="relative mx-auto max-w-5xl text-center">
          <h2 className={H2} style={WHITE}><Words text="Different Minds. One Mission." /></h2>
          <div className="mt-12 flex flex-wrap justify-center gap-5">
            {CULTURE.map((c) => <p key={c} className="rise"><span className="drift inline-block rounded-full border border-white/30 bg-white/10 px-7 py-4 text-lg font-semibold backdrop-blur">{c}</span></p>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <h2 className={H2}><Words text="Life at AltAc" /></h2>
        <div className="mt-10 grid auto-rows-[220px] gap-4 md:grid-cols-4">
          {GALLERY.map(([photo, alt, span]) => <div key={alt} className={span}><Photo id={photo} alt={alt} className="h-full rounded-3xl" /></div>)}
        </div>
        <p className="mt-3 text-sm text-stone-500">Representative stock photos.</p>
      </section>

      <section id="positions" className="scroll-mt-24 px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={H2}><Words text="Find Your Place" /></h2>
          <p className="mt-3 rounded-xl bg-orange-50 p-3 text-sm">These are sample opportunities for preview, not confirmed openings.</p>
          <label className="mt-6 flex items-center gap-3 rounded-full border border-stone-200 px-5 py-3">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search positions..." aria-label="Search positions" className="w-full bg-transparent outline-none" />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {FILTERS.map((f) => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-5 py-2 text-sm ${filter === f ? "bg-[#22231D] text-white" : "bg-[#FBF7F2]"}`}>{f}</button>)}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {jobs.map(([title, dept, type, mode, level, desc]) => (
              <article key={title} className="job rounded-3xl border border-stone-200 bg-[#FBF7F2] p-7">
                <p className="text-xs font-bold uppercase text-[#C2300B]">{dept} · Sample</p>
                <h3 className="mt-2 text-2xl font-bold">{title}</h3>
                <p className="mt-1 text-sm text-stone-500">{type} · {mode} · {level}</p>
                <p className="my-4 text-stone-600">{desc}</p>
                <Link to={`/contact?course=${encodeURIComponent(`Career: ${title}`)}`} className={BTN}>Apply Now <ArrowUpRight size={16} /></Link>
              </article>
            ))}
          </div>
          {!jobs.length && <p className="py-10 text-center">No matching positions.</p>}
        </div>
      </section>

      <section className="timeline mx-auto max-w-6xl px-5 py-24">
        <h2 className={H2}><Words text="Our Hiring Process" /></h2>
        <div className="relative mt-14 grid gap-10 md:grid-cols-5">
          <span aria-hidden className="line absolute bottom-0 left-6 top-0 w-1 bg-[#C2300B] md:bottom-auto md:left-0 md:right-0 md:top-6 md:h-1 md:w-auto" />
          {STEPS.map((s, i) => (
            <div key={s} className="step relative flex items-center gap-4 md:flex-col md:text-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-[#C2300B] bg-white font-bold">0{i + 1}</span>
              <p className="font-semibold">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-32 text-center text-white">
        <div className="absolute inset-0"><Photo id={P.meet} alt="" className="par h-full w-full" /></div>
        <div className="grad absolute inset-0 bg-gradient-to-r from-[#7c2d12]/90 to-[#22231D]/85" />
        <Floats />
        <div className="relative">
          <h2 className={H2} style={WHITE}><Words text="Your Next Chapter Starts Here." /></h2>
          <p className="mx-auto mt-5 max-w-xl">Have a passion for building, learning and creating something meaningful? Let&apos;s grow together.</p>
          <Link to="/contact" className={`${BTN} mt-8`}>Let&apos;s Connect</Link>
        </div>
      </section>
    </main>
  );
}