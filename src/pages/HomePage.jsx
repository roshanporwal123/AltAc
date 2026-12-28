import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Globe, InfinityIcon, Layers, ShieldCheck, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/ui/MagneticButton.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import ResilientImage from '../components/ui/ResilientImage.jsx';
import PageMeta from '../components/ui/PageMeta.jsx';
import { HOME_STATS, MODEL_PILLARS, SAMPLE_COURSES } from '../data/siteData.js';
import { prefersReducedMotion } from '../three/webglUtils.js';
import WhyAltAc from '../components/ui/WhyAltAc.jsx';
import Journey from '../components/ui/Journey.jsx';
import ScrollCards from '../components/ui/ScrollCards.jsx';
import ClimbTogether from '../components/ui/ClimbTogether.jsx';

gsap.registerPlugin(ScrollTrigger);

const HERO_WORDS_PRIMARY = ['Learn', 'Today.'];
const HERO_WORDS_ACCENT = ['Earn', 'Tomorrow.'];

export default function HomePage() {
  const pageRef = useRef(null);
  const horizontalWrapperRef = useRef(null);
  const horizontalTrackRef = useRef(null);
  const featuredCourses = SAMPLE_COURSES.slice(0, 3);
  const pillarIcons = [ShieldCheck, Compass, Layers, Users,Globe,InfinityIcon];

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.085,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.18,
        ease: 'power3.out', 
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.home-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from('.featured-course-card', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.featured-courses-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray('.parallax-media').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const counterObj = { value: 0 };

        if (target === 0) {
          el.textContent = `${prefix}0${suffix}`;
          return;
        }

        gsap.to(counterObj, {
          value: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counterObj.value)}${suffix}`;
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const wrapper = horizontalWrapperRef.current;
        const track = horizontalTrackRef.current;
        if (!wrapper || !track) return;

        const getScrollDistance = () => Math.max(track.scrollWidth - wrapper.clientWidth + 48, 0);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 10%',
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative bg-[#FFFFFF]">
      <PageMeta
        title="AltAc by Parallel – Alternate Academy in a Gurukul Way"
        description="Learn today and earn tomorrow with zero upfront fees. Explore industry-mentored courses and our transparent Guru Dakshina model at AltAc by Parallel."
      />

      {/* 1. LIGHT HERO: White & Soft Light Blue Gradient + Rich Royal Blue 3D Sphere */}
      {/* <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFF] to-[#E8F0FF]">
        <div
          aria-hidden="true"
          className="blob-drift-a absolute -top-24 -left-24 w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(98,201,245,0.22),transparent_70%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="blob-drift-b absolute bottom-0 right-0 w-[36rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(184,169,255,0.24),transparent_70%)] pointer-events-none"
        />
        <div aria-hidden="true" className="absolute inset-0 grid-light opacity-75 pointer-events-none" />

        <HeroOrbScene /> */}

        {/* Crisp white legibility scrim on left flank */}
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/90 via-[#F8FAFF]/48 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFFFFF] to-transparent pointer-events-none"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-28 pb-20">
          <div className="max-w-2xl">
            <p className="hero-fade text-sm font-medium text-[#315FEA] mb-5 tracking-wide">
              Alternate Academy in a Gurukul Way by Alternate Tech
            </p>

            <h1 className="font-display font-semibold tracking-tight leading-[1.04] text-[#0F172A] text-[clamp(2.75rem,6.2vw,4.9rem)]">
              <span className="inline-flex flex-wrap gap-x-[0.26em] mr-[0.26em]">
                {HERO_WORDS_PRIMARY.map((word) => (
                  <span key={word} className="inline-block overflow-hidden pb-1">
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </span>
              <span className="inline-flex flex-wrap gap-x-[0.26em]">
                {HERO_WORDS_ACCENT.map((word) => (
                  <span key={word} className="inline-block overflow-hidden pb-1">
                    <span className="hero-word inline-block text-gradient-brand">{word}</span>
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-fade mt-6 text-base sm:text-lg leading-relaxed text-[#334155] max-w-[54ch]">
              Education without financial barriers. Skills without limitations. Your career, our commitment.
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton to="/courses" variant="primary">
                Explore Courses
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>
              <MagneticButton to="/about" variant="secondary">
                Discover Our Model
              </MagneticButton>
            </div>

            <div className="hero-fade mt-14 pt-6 border-t border-[#172554]/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#475569]">
              <span>Zero upfront fees</span>
              <span aria-hidden="true" className="text-[#315FEA]">·</span>
              <span>Guru Dakshina capped under 10%</span>
              <span aria-hidden="true" className="text-[#315FEA]">·</span>
              <span>Real-world partner internships</span>
            </div>
          </div>
        </div>
      </section> */}

  <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#FFF7ED] to-[#FFEDD5]">
    <video
    aria-hidden="true"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
    >
    <source src="/videos/Video1.mp4" type="video/mp4" />
   </video>
   {/* <div
    aria-hidden="true"
    className="absolute inset-0 bg-white/5 sm:bg-transparent sm:bg-gradient-to-r sm:from-white/85 sm:from-15% sm:via-white/40 sm:via-45% sm:to-transparent sm:to-65% pointer-events-none"
   /> */}
   <div
    aria-hidden="true"
    className="absolute inset-0 bg-white/55 sm:bg-transparent sm:bg-gradient-to-r sm:from-white/70 sm:via-white/50 sm:via-45% sm:to-transparent sm:to-70% pointer-events-none"
  />

  <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-28 pb-20">
    {/* <div className="max-w-2xl"> */}
    <div className="max-w-2xl [text-shadow:0_0_12px_rgba(255,255,255,0.95)]">
      {/* <p className="hero-fade text-sm font-semibold text-[#C2410C] mb-5 tracking-wide"> */}
      <p className="hero-fade text-sm font-bold text-[#9A3412] mb-5 tracking-wide">
        Alternate Academy in a Gurukul Way by Alternate Tech
      </p>

      <h1 className="font-display font-semibold tracking-tight leading-[1.04] text-[#1C1917] text-[clamp(2.75rem,6.2vw,4.9rem)]">
        <span className="inline-flex flex-wrap gap-x-[0.26em] mr-[0.26em]">
          {HERO_WORDS_PRIMARY.map((word) => (
            <span key={word} className="inline-block overflow-hidden pb-1">
              <span className="hero-word inline-block">{word}</span>
            </span>
          ))}
        </span>
        <span className="inline-flex flex-wrap gap-x-[0.26em]">
          {HERO_WORDS_ACCENT.map((word) => (
            <span key={word} className="inline-block overflow-hidden pb-1">
              <span className="hero-word inline-block text-[#C2410C]">{word}</span>
            </span>
          ))}
        </span>
      </h1>

      {/* <p className="hero-fade mt-6 text-base sm:text-lg leading-relaxed text-[#292524] max-w-[54ch]"> */}
      <p className="hero-fade mt-6 text-base sm:text-lg font-medium leading-relaxed text-[#1C1917] max-w-[54ch]">
        Education without financial barriers. Skills without limitations. Your career, our commitment.
      </p>

      <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
        <Link
          to="/courses"
          className="group inline-flex items-center gap-2 rounded-full border-2 border-[#C2410C] bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#9A3412]"
        >
          Explore Courses
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center rounded-full border-2 border-[#C2410C] px-6 py-3 text-sm font-semibold text-[#C2410C] transition hover:-translate-y-1 hover:bg-[#FFEDD5]"
        >
          Discover Our Model
        </Link>
      </div>

      {/* <div className="hero-fade mt-14 pt-6 border-t border-[#FED7AA] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#57534E]"> */}
      <div className="hero-fade mt-14 pt-6 border-t border-[#FED7AA] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[#1C1917]">
        <span>Zero upfront fees</span>
        <span aria-hidden="true" className="text-[#C2410C]">·</span>
        <span>Guru Dakshina capped under 10%</span>
        <span aria-hidden="true" className="text-[#C2410C]">·</span>
        <span>Real-world partner internships</span>
      </div>
    </div>
  </div>
</section>

      {/* 2. LIGHT STATS STRIP: Pure White */}
      {/* <section className="relative py-16 sm:py-20 bg-[#FFFFFF] hairline-light-t hairline-light-b">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.displayLabel}
                className="home-reveal flex flex-col justify-between pb-6 sm:pb-0 sm:pr-6 border-b sm:border-b-0 sm:border-r last:border-0 border-[#172554]/10"
              >
                <div
                  className="stat-counter font-display tabular-nums text-4xl sm:text-5xl font-semibold text-gradient-brand leading-none"
                  data-target={stat.numericValue}
                  data-prefix={stat.prefix}
                  data-suffix={stat.suffix}
                >
                  {stat.prefix}
                  {stat.numericValue}
                  {stat.suffix}
                </div>
                <div className="mt-4">
                  <p className="font-display text-base font-semibold text-[#0F172A]">{stat.displayLabel}</p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <section className="relative py-16 sm:py-20 bg-[#FFF7ED] border-y border-[#FED7AA]">
   <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
      {HOME_STATS.map((stat) => (
        <div
          key={stat.displayLabel}
          className="home-reveal flex flex-col justify-between pb-6 sm:pb-0 sm:pr-6 border-b sm:border-b-0 sm:border-r last:border-0 border-[#FED7AA]"
        >
          <div
            className="stat-counter font-display tabular-nums text-4xl sm:text-5xl font-semibold text-[#C2410C] leading-none"
            data-target={stat.numericValue}
            data-prefix={stat.prefix}
            data-suffix={stat.suffix}
          >
            {stat.prefix}
            {stat.numericValue}
            {stat.suffix}
          </div>
          <div className="mt-4">
            <p className="font-display text-base font-semibold text-[#1C1917]">{stat.displayLabel}</p>
            <p className="mt-1 text-sm text-[#57534E] leading-relaxed">{stat.detail}</p>
          </div>
        </div>
      ))}
    </div>
   </div>
  </section>

      <WhyAltAc />

      {/* 3. DARK CONTRAST BAND: Deep Navy Horizontal Storytelling */}
      {/* <section
        ref={horizontalWrapperRef}
        className="relative py-20 lg:py-24 bg-gradient-to-br from-[#0F172A] via-[#121D3E] to-[#172554] text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="blob-drift-a absolute -top-32 right-0 w-[34rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(49,95,234,0.28),transparent_68%)] pointer-events-none"
        />
        <div aria-hidden="true" className="absolute inset-0 grid-dark opacity-50 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#62C9F5] mb-3">Our Shared-Outcome Model</p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-tight leading-[1.08] text-white">
                A timeless philosophy engineered for{' '}
                <span className="text-gradient-dark">modern careers.</span>
              </h2>
            </div>
            <div className="lg:text-right">
              <p className="text-sm sm:text-base text-[#CBD5E1] max-w-sm lg:ml-auto leading-relaxed">
                We teach first and earn only when you do. Explore the four pillars guiding every learner.
              </p>
              <Link
                to="/how-it-works"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#62C9F5] hover:text-[#B8A9FF] transition-colors"
              >
                See the 6-step journey
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <div
            ref={horizontalTrackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 will-change-transform"
          >
            {MODEL_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx];
              return (
                <TiltCard
                  key={pillar.title}
                  maxTilt={4}
                  className="lg:w-[440px] lg:shrink-0 h-full"
                >
                  <article className="card-dark relative h-full rounded-2xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                    <div className="card-glow-overlay-dark" aria-hidden="true" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-4 mb-8">
                        <span className="font-mono tabular-nums text-sm font-medium text-[#62C9F5]">
                          {pillar.number}
                        </span>
                        <span className="animate-gentle-float inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#315FEA]/22 border border-[#62C9F5]/28 text-[#62C9F5]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-[#CBD5E1]">
                        {pillar.body}
                      </p>
                    </div>
                    <div className="relative z-10 mt-8 pt-4 border-t border-white/10 text-xs text-[#B8A9FF] font-medium">
                      AltAc by Parallel · Pillar 0{idx + 1}
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section> */}
      {/* <section className="relative py-20 lg:py-24 bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#E3ECFF] text-[#0F172A] overflow-hidden"> */}
      <section className="relative py-20 lg:py-24 overflow-hidden bg-[#FFF7ED] [&_h2]:!text-[#1C1917] [&_h2_span]:![-webkit-text-fill-color:#C2410C] [&_p]:!text-[#292524] [&_a]:!text-[#C2410C] [&_article]:![background:#FFFFFF] [&_article]:!shadow-lg [&_h3]:!text-[#1C1917] [&_.font-mono]:!text-[#C2410C] [&_.animate-gentle-float]:!bg-[#C2410C] [&_.animate-gentle-float]:!text-white [&_article_.border-t]:!text-[#9A3412] [&_article_.border-t]:!border-[#FED7AA]">
   {/* <div
    aria-hidden="true"
    className="blob-drift-a absolute -top-32 right-0 w-[34rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(49,95,234,0.28),transparent_68%)] pointer-events-none"
  /> */}
   <div aria-hidden="true" className="absolute inset-0 grid-dark opacity-50 pointer-events-none" />

   <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 mb-12">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#62C9F5] mb-3">Our Shared-Outcome Model</p>
        <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-tight leading-[1.08] text-white">
          A timeless philosophy engineered for{' '}
          <span className="text-gradient-dark">modern careers.</span>
        </h2>
      </div>
      <div className="lg:text-right">
        <p className="text-sm sm:text-base text-[#CBD5E1] max-w-sm lg:ml-auto leading-relaxed">
          We teach first and earn only when you do. Explore the six pillars guiding every learner.
        </p>
        <Link
          to="/how-it-works"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#62C9F5] hover:text-[#B8A9FF] transition-colors"
        >
          See the 6-step journey
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  </div>

  <div className="relative z-10">
    <ScrollCards>
      {MODEL_PILLARS.map((pillar, idx) => {
        const Icon = pillarIcons[idx];
        return (
          <TiltCard key={pillar.title} maxTilt={4} className="w-[85vw] sm:w-[440px] shrink-0">
            <article className="card-dark relative h-full rounded-2xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
              <div className="card-glow-overlay-dark" aria-hidden="true" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono tabular-nums text-sm font-medium text-[#62C9F5]">
                    {pillar.number}
                  </span>
                  <span className="animate-gentle-float inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#315FEA]/22 border border-[#62C9F5]/28 text-[#62C9F5]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#CBD5E1]">{pillar.body}</p>
              </div>
              <div className="relative z-10 mt-8 pt-4 border-t border-white/10 text-xs text-[#B8A9FF] font-medium">
                AltAc by Parallel · Pillar 0{idx + 1}
              </div>
            </article>
          </TiltCard>
        );
      })}
    </ScrollCards>
  </div>
 </section>

 <Journey />

      {/* 4. LIGHT SHOWCASE: Ice White Featured Courses */}
      {/* <section className="relative py-24 sm:py-28 bg-[#F8FAFF] hairline-light-t">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="home-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#315FEA] mb-3">Featured Sample Tracks</p>
              <h2 className="font-display text-[clamp(2rem,3.5vw,2.9rem)] font-semibold tracking-tight leading-[1.1] text-[#0F172A]">
                Hands-on disciplines built around real work.
              </h2>
            </div>
            <MagneticButton to="/courses" variant="secondary">
              View All Tracks
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="featured-courses-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {featuredCourses[0] && (
              <TiltCard maxTilt={3.5} className="featured-course-card lg:col-span-7">
                <article className="card-light relative h-full rounded-2xl overflow-hidden flex flex-col">
                  <div className="card-glow-overlay z-10" aria-hidden="true" />
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F0FF]">
                    <ResilientImage
                      src={featuredCourses[0].image}
                      alt={featuredCourses[0].title}
                      accentFrom={featuredCourses[0].accentFrom}
                      accentTo={featuredCourses[0].accentTo}
                      className="parallax-media w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative z-10 p-7 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-3">
                        <span>{featuredCourses[0].category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredCourses[0].duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredCourses[0].format}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                        {featuredCourses[0].title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                        {featuredCourses[0].description}
                      </p>
                    </div>
                    <div className="mt-6 pt-5 border-t border-[#172554]/8 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#334155] truncate">
                        {featuredCourses[0].skills.slice(0, 4).join(' · ')}
                      </span>
                      <Link
                        to={`/courses?track=${featuredCourses[0].id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315FEA] hover:text-[#7357E8] whitespace-nowrap shrink-0 transition-colors"
                      >
                        Explore Course
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            )}

            <div className="lg:col-span-5 flex flex-col gap-6">
              {featuredCourses.slice(1, 3).map((course) => (
                <TiltCard key={course.id} maxTilt={3.5} className="featured-course-card flex-1">
                  <article className="card-light relative h-full rounded-2xl overflow-hidden flex flex-col sm:flex-row lg:flex-col">
                    <div className="card-glow-overlay z-10" aria-hidden="true" />
                    <div className="relative aspect-[16/10] sm:w-44 sm:aspect-auto lg:w-full lg:aspect-[16/9] shrink-0 overflow-hidden bg-[#E8F0FF]">
                      <ResilientImage
                        src={course.image}
                        alt={course.title}
                        accentFrom={course.accentFrom}
                        accentTo={course.accentTo}
                        className="parallax-media w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative z-10 p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#475569] mb-2">
                          <span>{course.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{course.duration}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed line-clamp-2">
                          {course.description}
                        </p>
                      </div>
                      <Link
                        to={`/courses?track=${course.id}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#315FEA] hover:text-[#7357E8] whitespace-nowrap shrink-0 transition-colors"
                      >
                        Explore Course
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section> */}

  <section className="relative py-24 sm:py-28 bg-[#FFF7ED] hairline-light-t">
   <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
     <div className="home-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
       <div className="max-w-xl">
         <p className="text-sm font-medium text-[#C2410C] mb-3">Featured Sample Tracks</p>
         <h2 className="font-display text-[clamp(2rem,3.5vw,2.9rem)] font-semibold tracking-tight leading-[1.1] text-[#1C1917]">
            Hands-on disciplines built around real work.
         </h2>
      </div>
      <MagneticButton to="/courses" variant="secondary">
         View All Tracks
        <ArrowRight className="w-4 h-4" />
      </MagneticButton>
    </div>

    <div className="featured-courses-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {featuredCourses[0] && (
        <TiltCard maxTilt={3.5} className="featured-course-card lg:col-span-7">
          <article className="card-light relative h-full rounded-2xl overflow-hidden flex flex-col bg-white border border-[#FED7AA]">
            <div className="card-glow-overlay z-10" aria-hidden="true" />
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFEDD5]">
              <ResilientImage
                src={featuredCourses[0].image}
                alt={featuredCourses[0].title}
                accentFrom="#FDBA74"
                accentTo="#C2410C"
                className="parallax-media w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 p-7 sm:p-8 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                  <span>{featuredCourses[0].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredCourses[0].duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredCourses[0].format}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {featuredCourses[0].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl">
                  {featuredCourses[0].description}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#7C2D12]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#44403C] truncate">
                  {featuredCourses[0].skills.slice(0, 4).join(' · ')}
                </span>
                <Link
                  to={`/courses?track=${featuredCourses[0].id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap shrink-0 transition-colors"
                >
                  Explore Course
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        </TiltCard>
      )}

      <div className="lg:col-span-5 flex flex-col gap-6">
        {featuredCourses.slice(1, 3).map((course) => (
          <TiltCard key={course.id} maxTilt={3.5} className="featured-course-card flex-1">
            <article className="card-light relative h-full rounded-2xl overflow-hidden flex flex-col sm:flex-row lg:flex-col bg-white border border-[#FED7AA]">
              <div className="card-glow-overlay z-10" aria-hidden="true" />
              <div className="relative aspect-[16/10] sm:w-44 sm:aspect-auto lg:w-full lg:aspect-[16/9] shrink-0 overflow-hidden bg-[#FFEDD5]">
                <ResilientImage
                  src={course.image}
                  alt={course.title}
                  accentFrom="#FDBA74"
                  accentTo="#C2410C"
                  className="parallax-media w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2">
                    <span>{course.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#57534E] leading-relaxed line-clamp-2">
                    {course.description}
                  </p>
                </div>
                <Link
                  to={`/courses?track=${course.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap shrink-0 transition-colors"
                >
                  Explore Course
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </TiltCard>
        ))}
        </div>
      </div>
    </div>
 </section>
      {/* 5. LIGHT BLUE TO MIDNIGHT CTA STATEMENT */}
      {/* <section className="relative py-24 sm:py-28 bg-gradient-to-br from-[#172554] via-[#131F48] to-[#0F172A] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="blob-drift-b absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[22rem] rounded-full bg-[radial-gradient(circle,rgba(115,87,232,0.28),transparent_70%)] pointer-events-none"
        />
        <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8 text-center home-reveal">
          <p className="text-sm font-medium text-[#62C9F5] mb-4">Our Core Philosophy</p>
          <blockquote className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-semibold tracking-tight leading-[1.12] text-white">
            &ldquo;If you don’t succeed, <span className="text-gradient-dark">we don’t succeed.&rdquo;</span>
          </blockquote>
          <p className="mt-6 text-base sm:text-lg text-[#CBD5E1] max-w-xl mx-auto leading-relaxed">
            Bring the curiosity and commitment. We bring the mentorship, partner internships, and career pathways.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contact" variant="primary">
              Start Your Learning Journey
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/careers" variant="secondary-dark">
              Explore Career Pathways
            </MagneticButton>
          </div>
        </div>
      </section> */}
      <ClimbTogether/>
    </div>
  );
}
