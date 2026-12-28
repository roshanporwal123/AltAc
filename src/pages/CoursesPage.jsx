// import { useEffect, useMemo, useRef, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import { AnimatePresence, motion } from 'framer-motion';
// import { ArrowRight, CheckCircle2, Clock, X } from 'lucide-react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { SAMPLE_COURSES } from '../data/siteData.js';
// import ResilientImage from '../components/ui/ResilientImage.jsx';
// import TiltCard from '../components/ui/TiltCard.jsx';
// import MagneticButton from '../components/ui/MagneticButton.jsx';
// import PageMeta from '../components/ui/PageMeta.jsx';
// import { prefersReducedMotion } from '../three/webglUtils.js';

// gsap.registerPlugin(ScrollTrigger);

// const CATEGORIES = ['All', 'Engineering', 'AI & Data', 'Design', 'Cloud & Growth'];

// export default function CoursesPage() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [activeCourse, setActiveCourse] = useState(null);
//   const pageRef = useRef(null);

//   useEffect(() => {
//     const trackId = searchParams.get('track');
//     if (trackId) {
//       const found = SAMPLE_COURSES.find((c) => c.id === trackId);
//       if (found) setActiveCourse(found);
//     }
//   }, [searchParams]);

//   useEffect(() => {
//     if (!activeCourse) return;
//     const onKeyDown = (e) => {
//       if (e.key === 'Escape') closeCourse();
//     };
//     document.body.style.overflow = 'hidden';
//     window.addEventListener('keydown', onKeyDown);
//     return () => {
//       document.body.style.overflow = '';
//       window.removeEventListener('keydown', onKeyDown);
//     };
//   }, [activeCourse]);

//   useEffect(() => {
//     if (prefersReducedMotion() || !pageRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.from('.courses-hero-in', {
//         y: 22,
//         opacity: 0,
//         duration: 0.75,
//         stagger: 0.08,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//       });

//       gsap.from('.course-grid-item', {
//         y: 34,
//         opacity: 0,
//         duration: 0.72,
//         stagger: 0.09,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//         scrollTrigger: {
//           trigger: '.courses-grid',
//           start: 'top 85%',
//           once: true,
//         },
//       });
//     }, pageRef);
//     return () => ctx.revert();
//   }, []);

//   const filteredCourses = useMemo(() => {
//     if (selectedCategory === 'All') return SAMPLE_COURSES;
//     return SAMPLE_COURSES.filter((c) => c.category === selectedCategory);
//   }, [selectedCategory]);

//   const openCourse = (course) => {
//     setActiveCourse(course);
//     setSearchParams({ track: course.id }, { replace: true });
//   };

//   const closeCourse = () => {
//     setActiveCourse(null);
//     setSearchParams({}, { replace: true });
//   };

//   return (
//     <div ref={pageRef} className="relative min-h-screen bg-[#FFF7ED] pt-24 sm:pt-28 pb-24 overflow-hidden">
//       <PageMeta
//         title="Courses – AltAc by Parallel"
//         description="Explore editable sample learning tracks across engineering, AI systems, product design, data analytics, cloud infrastructure, and digital growth."
//       />

//       <div
//         aria-hidden="true"
//         className="absolute inset-x-0 top-0 h-[26rem] bg-gradient-to-b from-[#FFF7ED] to-transparent pointer-events-none"
//       />
//       <div aria-hidden="true" className="absolute inset-0 grid-light opacity-50 pointer-events-none" />

//       <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
//         <div className="max-w-3xl mb-12">
//           <p className="courses-hero-in text-sm font-medium text-[#C2410C] mb-3">
//             Sample Curriculum Catalog
//           </p>
//           <h1 className="courses-hero-in font-display font-semibold tracking-tight leading-[1.06] text-[clamp(2.4rem,5vw,3.95rem)] text-[#1C1917]">
//             Discover Your <span className="text-[#C2410C]">Craft.</span>
//           </h1>
//           <p className="courses-hero-in mt-5 text-base sm:text-lg text-[#292524] leading-relaxed max-w-[60ch]">
//             Every track below is an editable sample program illustrating how AltAc by Parallel blends mentor-led theory with real partner projects. Zero upfront cost to explore and begin.
//           </p>
//         </div>

//         {/* Interactive Filter Tabs */}
//         <div
//           className="courses-hero-in mb-12 flex flex-wrap items-center gap-2 pb-6 hairline-light-b"
//           role="tablist"
//           aria-label="Filter sample courses by discipline"
//         >
//           {CATEGORIES.map((category) => {
//             const active = selectedCategory === category;
//             return (
//               <button
//                 key={category}
//                 type="button"
//                 role="tab"
//                 aria-selected={active}
//                 onClick={() => setSelectedCategory(category)}
//                 className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
//                   active
//                     ? 'bg-[#C2410C] text-white hover:bg-[#9A3412] shadow-[0_10px_20px_-10px_rgba(194,65,12,0.45)]'
//                     : 'text-[#292524] bg-white border border-[#7C2D12]/12 hover:text-[#1C1917] hover:border-[#C2410C]/40'
//                 }`}
//               >
//                 {category}
//               </button>
//             );
//           })}
//           <span className="ml-auto hidden sm:inline text-xs font-mono tabular-nums text-[#57534E]">
//             {filteredCourses.length} {filteredCourses.length === 1 ? 'track' : 'tracks'}
//           </span>
//         </div>

//         {/* Pure White Course Cards with Navy Typography & Blue Gradient Buttons */}
//         <motion.div layout className="courses-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <AnimatePresence mode="popLayout">
//             {filteredCourses.map((course) => (
//               <motion.div
//                 key={course.id}
//                 layout
//                 initial={{ opacity: 0, y: 18 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.96 }}
//                 transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
//                 className="course-grid-item"
//               >
//                 <TiltCard maxTilt={4.5} className="h-full">
//                   <article className="card-light relative h-full rounded-2xl overflow-hidden flex flex-col">
//                     <div className="card-glow-overlay z-10" aria-hidden="true" />
//                     <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF7ED]">
//                       <ResilientImage
//                         src={course.image}
//                         alt={course.title}
//                         accentFrom={course.accentFrom}
//                         accentTo={course.accentTo}
//                         className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.05]"
//                       />
//                     </div>

//                     <div className="relative z-10 p-6 flex flex-col flex-1 justify-between">
//                       <div>
//                         <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
//                           <span>{course.category}</span>
//                           <span aria-hidden="true">·</span>
//                           <span className="inline-flex items-center gap-1">
//                             <Clock className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
//                             {course.duration}
//                           </span>
//                         </div>

//                         <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
//                           {course.title}
//                         </h2>

//                         <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
//                           {course.description}
//                         </p>

//                         <div className="mt-5 pt-4 border-t border-[#7C2D12]/8">
//                           <p className="text-xs text-[#78716C] mb-1.5">Skills covered</p>
//                           <p className="text-xs sm:text-[13px] text-[#7C2D12] leading-relaxed">
//                             {course.skills.join(' · ')}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="mt-6">
//                         <button
//                           type="button"
//                           onClick={() => openCourse(course)}
//                           className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-12px_rgba(194,65,12,0.55)] hover:bg-[#9A3412] hover:shadow-[0_14px_26px_-10px_rgba(194,65,12,0.62)] transition-shadow cursor-pointer min-h-[44px]"
//                         >
//                           Explore Course
//                           <ArrowRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </div>
//                   </article>
//                 </TiltCard>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>

//         {/* Bottom Deep Navy Accent Callout */}
//         <div className="mt-20 rounded-3xl bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] text-[#1C1917] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
//           <div className="max-w-xl">
//             <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
//               Unsure which sample track matches your strengths?
//             </h2>
//             <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
//               Reach out to discuss your background and goals. Course structures are editable and designed to adapt as our academy cohorts grow.
//             </p>
//           </div>
//           <MagneticButton to="/contact" variant="primary">
//             Talk to Our Team
//             <ArrowRight className="w-4 h-4" />
//           </MagneticButton>
//         </div>
//       </div>

//       {/* Crisp White Syllabus Detail Drawer */}
//       <AnimatePresence>
//         {activeCourse && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             className="fixed inset-0 z-[80] bg-[#1C1917]/50 flex justify-end"
//             onClick={closeCourse}
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="course-drawer-title"
//           >
//             <motion.div
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
//               onClick={(e) => e.stopPropagation()}
//               className="w-full max-w-xl bg-[#FFFFFF] border-l border-[#7C2D12]/10 h-full overflow-y-auto p-6 sm:p-8 flex flex-col shadow-2xl"
//             >
//               <div className="flex items-center justify-between gap-4 pb-5 hairline-light-b">
//                 <div className="text-xs text-[#57534E]">
//                   <span>{activeCourse.category}</span>
//                   <span className="mx-2" aria-hidden="true">·</span>
//                   <span>{activeCourse.level}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={closeCourse}
//                   aria-label="Close course details"
//                   className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#7C2D12]/16 text-[#1C1917] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors cursor-pointer"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="mt-6 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#FFF7ED] shrink-0">
//                 <ResilientImage
//                   src={activeCourse.image}
//                   alt={activeCourse.title}
//                   accentFrom={activeCourse.accentFrom}
//                   accentTo={activeCourse.accentTo}
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               <div className="mt-6 space-y-6 flex-1">
//                 <div>
//                   <h2 id="course-drawer-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
//                     {activeCourse.title}
//                   </h2>
//                   <p className="mt-2 text-xs text-[#C2410C] font-medium">
//                     {activeCourse.duration} · {activeCourse.format} · Sample Syllabus
//                   </p>
//                   <p className="mt-4 text-sm sm:text-base text-[#292524] leading-relaxed">
//                     {activeCourse.description}
//                   </p>
//                 </div>

//                 <div className="pt-5 hairline-light-t">
//                   <h3 className="font-display text-base font-semibold text-[#7C2D12] mb-3">
//                     Skills Covered
//                   </h3>
//                   <p className="text-sm text-[#292524] leading-relaxed">
//                     {activeCourse.skills.join(' · ')}
//                   </p>
//                 </div>

//                 <div className="pt-5 hairline-light-t">
//                   <h3 className="font-display text-base font-semibold text-[#7C2D12] mb-4">
//                     Sample Learning Modules
//                   </h3>
//                   <div className="space-y-4">
//                     {activeCourse.modules.map((mod, idx) => (
//                       <div key={mod.title} className="pb-4 border-b border-[#7C2D12]/8 last:border-0">
//                         <p className="font-display text-sm sm:text-base font-medium text-[#1C1917]">
//                           <span className="font-mono tabular-nums text-[#C2410C] mr-2">
//                             0{idx + 1}.
//                           </span>
//                           {mod.title}
//                         </p>
//                         <p className="mt-1 text-sm text-[#57534E] leading-relaxed">{mod.detail}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="pt-5 hairline-light-t">
//                   <h3 className="font-display text-base font-semibold text-[#7C2D12] mb-3">
//                     Expected Outcomes
//                   </h3>
//                   <ul className="space-y-2.5">
//                     {activeCourse.outcomes.map((outcome) => (
//                       <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#292524]">
//                         <CheckCircle2 className="w-4 h-4 text-[#C2410C] mt-0.5 shrink-0" aria-hidden="true" />
//                         <span>{outcome}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               <div className="mt-8 pt-6 hairline-light-t">
//                 <MagneticButton
//                   to={`/contact?course=${encodeURIComponent(activeCourse.title)}`}
//                   variant="primary"
//                   className="w-full"
//                 >
//                   Express Interest in This Track
//                   <ArrowRight className="w-4 h-4" />
//                 </MagneticButton>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
import { useLayoutEffect, useEffect, useRef, useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Hammer, Sprout, Coins, Search, Sparkles } from "lucide-react";
import PageMeta from "../components/ui/PageMeta.jsx";
import { Card, Modal } from "../components/ui/GurukulCourse.jsx";
import { ALL, FILTERS } from "../data/gurukulData.js";
import { SAMPLE_COURSES } from "../data/siteData.js";
import GurukulHero from "../components/ui/GurukulHero.jsx";

gsap.registerPlugin(ScrollTrigger);
const STAGES = [
  [BookOpen, "Learn", "Gain practical knowledge."],
  [Hammer, "Build", "Work on real-world projects."],
  [Sprout, "Grow", "Develop your skills and portfolio."],
  [Coins, "Earn", "Explore career and earning opportunities."],
];
const VALUES = ["Zero Upfront Cost", "Learn by Doing", "Real-World Projects", "Modern Guru Dakshina – Capped at 10%", "Pay Back Only After Earning Eligibility"];
const BTN = "rounded-full px-7 py-3 font-semibold";
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function CoursesPage() {
  const [filter, setFilter] = useState("All Courses");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const [active, setActive] = useState(null);
  const [params, setParams] = useSearchParams();
  const root = useRef(null);
  const q = query.trim().toLowerCase();
  const list = ALL.filter((c) => (filter === "All Courses" || c.category === filter) && `${c.title} ${c.skills}`.toLowerCase().includes(q));

  useEffect(() => {
    const old = SAMPLE_COURSES.find((c) => c.id === params.get("track"));
    const found = ALL.find((c) => c.title === old?.title);
    if (found) setActive(found);
  }, [params]);

  const close = useCallback(() => {
    setActive(null);
    if (params.has("track")) setParams({}, { replace: true });
  }, [params, setParams]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".g-card", { opacity: 0, y: 40 });
      ScrollTrigger.batch(".g-card", { start: "top 92%", onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.08 }) });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter, q, limit]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-in", { opacity: 0, y: 30, stagger: 0.15 });
      gsap.to(".shape", { rotation: 40, duration: 6, yoyo: true, repeat: -1 });
      gsap.to(".parallax", { yPercent: 60, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray(".fade").forEach((el) => gsap.from(el, { opacity: 0, y: 40, scrollTrigger: { trigger: el, start: "top 90%" } }));
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="bg-[#FFF8EE] text-[#2B2B2B]">
      <PageMeta title="Courses | AltAc by Parallel" description="Learn industry-ready skills with AltAc." />

      {/* <header className="hero relative overflow-hidden px-4 pb-24 pt-36 text-center">
        <div className="parallax pointer-events-none absolute inset-0">
          <div className="shape absolute left-[5%] top-24 h-32 w-32 rounded-[35%] bg-gradient-to-br from-orange-300 to-amber-100 shadow-2xl" />
          <div className="shape absolute right-[6%] top-40 h-24 w-24 rounded-full border-[18px] border-orange-200 shadow-xl" />
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-200/40 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl">
          <h1 className="hero-in font-serif text-5xl font-bold md:text-7xl">Explore Skills. <span className="text-orange-600">Build Your Future.</span></h1>
          <p className="hero-in mt-6 text-lg text-stone-600">Learn industry-ready skills, build real-world projects and create opportunities.</p>
          <div className="hero-in mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={() => go("market")} className={`${BTN} bg-orange-600 text-white`}>Explore Courses</button>
            <button onClick={() => go("journey")} className={`${BTN} border border-[#2B2B2B]`}>Discover Learning</button>
          </div>
        </div>
      </header> */}
      <GurukulHero />

      <section id="market" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
        <label className="mx-auto flex max-w-xl items-center gap-3 rounded-full bg-white px-5 py-4 shadow-lg">
          <Search className="text-orange-600" />
          <input value={query} onChange={(e) => { setQuery(e.target.value); setLimit(12); }} placeholder="Search for courses, skills or technologies......" aria-label="Search courses" className="w-full bg-transparent outline-none" />
        </label>
        <div className="my-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => { setFilter(f); setLimit(12); }} aria-pressed={filter === f}
              className={`rounded-full px-4 py-2 text-sm ${filter === f ? "bg-[#2B2B2B] text-white" : "bg-white text-stone-700"}`}>
              {f} ({f === "All Courses" ? ALL.length : ALL.filter((c) => c.category === f).length})
            </button>
          ))}
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, limit).map((c) => <Card key={c.title} course={c} onOpen={setActive} />)}
        </div>
        {!list.length && <p className="py-12 text-center">No courses found.</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {limit < list.length && <button onClick={() => setLimit(limit + 12)} className={`${BTN} bg-orange-600 text-white`}>Load More</button>}
          <button onClick={() => { setFilter("All Courses"); setQuery(""); setLimit(ALL.length); }} className={`${BTN} border border-[#2B2B2B]`}>View All Courses</button>
        </div>
      </section>

      <section id="journey" className="scroll-mt-24 bg-[#2B2B2B] px-4 py-24 text-white">
        <h2 className="text-center font-serif text-4xl font-bold">More Than Courses. A Journey of Growth.</h2>
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-4">
          {STAGES.map(([Icon, title, text], i) => (
            <div key={title} className={`fade rounded-t-full border border-orange-400/40 px-6 pb-8 pt-14 text-center ${i % 2 ? "md:mt-12" : ""}`}>
              <Icon className="mx-auto h-10 w-10 text-orange-400" />
              <h3 className="mt-4 font-serif text-2xl">{i + 1}. {title}</h3>
              <p className="mt-2 text-sm text-stone-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4 px-4 py-20">
        {VALUES.map((v) => <p key={v} className="fade flex items-center gap-2 rounded-full bg-white px-6 py-4 font-semibold shadow"><Sparkles className="shrink-0 text-orange-600" size={18} />{v}</p>)}
      </section>

      <section className="fade mx-4 mb-16 rounded-[3rem] bg-gradient-to-br from-orange-500 to-orange-700 px-6 py-20 text-center text-white">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Your Future Starts With One Skill.</h2>
        <p className="mt-4">Join a new generation of learners and build something meaningful.</p>
        <Link to="/contact" className={`${BTN} mt-8 inline-block bg-white text-orange-700`}>Start Learning Today</Link>
      </section>

      {active && <Modal course={active} onClose={close} />}
    </main>
  );
}