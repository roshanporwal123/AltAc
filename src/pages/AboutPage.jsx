import { useEffect, useRef } from 'react';
import { ArrowRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/ui/MagneticButton.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import PageMeta from '../components/ui/PageMeta.jsx';
import { prefersReducedMotion } from '../three/webglUtils.js';
import mentorshipImg from '../assets/images/mentorship.jpg';
import OrbitBg from '../components/ui/OrbitBg.jsx';
import AboutExtras from '../components/ui/AboutExtras.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-hero-in', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.about-paragraph').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('.about-model-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-model-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.philosophy-reveal', {
        y: 40,
        scale: 0.97,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.philosophy-reveal',
          start: 'top 82%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen pt-20">
      <PageMeta
        title="About Us – AltAc by Parallel"
        description="Learn how AltAc by Parallel blends the timeless Gurukul tradition with zero upfront fees and a transparent Guru Dakshina model capped under 10%."
      />

      {/* 1. WHITE INTRODUCTION + 3D Gurukul Knowledge Tree */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#FFFFFF]">
        <OrbitBg />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="about-hero-in text-sm font-medium text-[#C2410C]">
                AltAc by Parallel
              </p>

              <h1 className="about-hero-in font-display font-semibold tracking-tight leading-[1.05] text-[clamp(2.4rem,5vw,4.1rem)] text-[#1C1917]">
                Education Without <span className="text-[#C2410C]">Boundaries.</span>
              </h1>

              <div className="pt-4 space-y-6">
                <h2 className="about-hero-in font-display text-2xl sm:text-3xl font-semibold text-[#7C2D12]">
                  About AltAc by Parallel
                </h2>

                <p className="about-paragraph text-base sm:text-[1.06rem] leading-[1.78] text-[#292524] max-w-[62ch]">
                  At <span className="text-[#C2410C] font-semibold">AltAc by Parallel</span> (Alternate Academy in a Gurukul way by Alternate Tech), we believe{' '}
                  <span className="text-[#C2410C] font-semibold">financial barriers</span> should never stand between curiosity and a career. All you need is the itch to learn—we take care of the rest.
                </p>

                <p className="about-paragraph text-base sm:text-[1.06rem] leading-[1.78] text-[#292524] max-w-[62ch]">
                  Inspired by the timeless <span className="text-[#C2410C] font-semibold">Gurukul tradition</span>, we teach first and earn only when you do. There are{' '}
                  <span className="text-[#1C1917] font-semibold">no upfront fees</span>, no background checks, and no stressful financial commitments before you even begin.
                </p>
              </div>
            </div>

            {/* <div className="lg:col-span-6 about-hero-in">
              <div className="relative h-[400px] sm:h-[500px] lg:h-[560px] w-full rounded-3xl overflow-hidden border border-[#7C2D12]/10 bg-gradient-to-br from-[#FFF7ED] to-[#FFF7ED] shadow-[0_24px_56px_-28px_rgba(23,37,84,0.2)]">
                <GurukulTreeScene />
                <p className="pointer-events-none absolute bottom-4 left-5 right-5 text-xs text-[#57534E]">
                  Move your cursor to explore the digital Gurukul sanctuary
                </p>
              </div>
            </div> */}
            <div className="lg:col-span-6 about-hero-in">
    <div className="relative h-[400px] sm:h-[500px] lg:h-[560px] w-full rounded-3xl overflow-hidden border border-[#7C2D12]/10 bg-[#FFF7ED] shadow-[0_24px_56px_-28px_rgba(23,37,84,0.2)]">
     <img
      src={mentorshipImg}
      alt="Students learning together"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
    />
    </div>
   </div>
          </div>
        </div>
      </section>

      {/* 2. LIGHT BLUE SECTION: How Our Model Works — Exact Verbatim 4 Cards */}
      <section className="relative py-20 sm:py-28 bg-[#FFF7ED] hairline-light-t">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="about-paragraph max-w-2xl mb-14">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight text-[#1C1917]">
              How Our Model Works
            </h2>
          </div>

          <div className="about-model-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard className="about-model-card h-full">
              <article className="card-light relative h-full rounded-2xl p-8 sm:p-9 overflow-hidden">
                <div className="card-glow-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  <span className="animate-gentle-float mb-6 inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#C2410C]">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#7C2D12]">
                    01. Zero Upfront Cost
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#292524]">
                    Enroll in any of our courses <span className="text-[#C2410C] font-medium">completely free</span>. If you try a skill and realize it isn&apos;t for you—or if you don&apos;t end up earning from it—you owe us nothing. Consider it a risk-free way to discover your true calling.
                  </p>
                </div>
              </article>
            </TiltCard>

            <TiltCard className="about-model-card h-full">
              <article className="card-light relative h-full rounded-2xl p-8 sm:p-9 overflow-hidden">
                <div className="card-glow-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  <span className="animate-gentle-float mb-6 inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#FFEDD5] text-[#9A3412]">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#7C2D12]">
                    02. Modern Guru Dakshina (Capped at 10%)
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#292524]">
                    Once our training helps you land a job, paid internship, or freelance income, you give back through a transparent <span className="text-[#C2410C] font-medium">Guru Dakshina model</span>—strictly capped at under 10% of your earnings. How you structure your contribution is flexible, with zero pressure or hidden clauses.
                  </p>
                </div>
              </article>
            </TiltCard>

            <TiltCard className="about-model-card h-full">
              <article className="card-light relative h-full rounded-2xl p-8 sm:p-9 overflow-hidden">
                <div className="card-glow-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  <span className="animate-gentle-float mb-6 inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#C2410C]">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#7C2D12]">
                    03. Learn by Doing
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#292524]">
                    Theory alone doesn&apos;t build careers. Alongside your coursework, we connect you with <span className="text-[#C2410C] font-medium">real-world internships</span> at our partner companies so you gain hands-on experience while you learn.
                  </p>
                </div>
              </article>
            </TiltCard>

            <TiltCard className="about-model-card h-full">
              <article className="card-light relative h-full rounded-2xl p-8 sm:p-9 overflow-hidden">
                <div className="card-glow-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  <span className="animate-gentle-float mb-6 inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#FFEDD5] text-[#9A3412]">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#7C2D12]">
                    04. Tailored Career Pathways
                  </h3>
                  <p className="mt-4 text-[15px] sm:text-base leading-[1.78] text-[#292524]">
                    After completing your program, we actively help transition you into <span className="text-[#C2410C] font-medium">paid internships, full-time roles, or independent freelancing</span>—whichever path fits your strengths best.
                  </p>
                </div>
              </article>
            </TiltCard>
          </div>
        </div>
      </section>
      <AboutExtras />
    </div>
  );
}
