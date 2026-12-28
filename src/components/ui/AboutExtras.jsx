import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LeadingTomorrow from "./LeadingTomorrow";

gsap.registerPlugin(ScrollTrigger);

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const steps = [
  ["Learn", "Build strong basics with guided lessons and mentors."],
  ["Build", "Work on practical projects that solve real problems."],
  ["Grow", "Prepare for internships and career opportunities."],
];

const btn =
  "inline-flex rounded-full bg-[#C2410C] px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl";

function Photo({ id, alt, fallback, className = "" }) {
  return (
    <img
      src={img(id)}
      alt={alt}
      loading="lazy"
      onLoad={() => ScrollTrigger.refresh()}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export default function AboutExtras() {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.from("[data-reveal]", {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: { trigger: "[data-reveal]", start: "top 80%" },
      });

      gsap.from("[data-step]", {
        x: 40,
        autoAlpha: 0,
        stagger: 0.2,
        duration: 0.7,
        scrollTrigger: { trigger: "[data-steps]", start: "top 80%" },
      });

      gsap.to("[data-float]", {
        y: -24,
        rotation: 12,
        duration: 3,
        stagger: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      {/* Section 1 */}
      <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div data-parallax className="absolute -inset-y-[12%] inset-x-0">
          <Photo
            id="photo-1522202176988-66273c2fd55f"
            alt="Students learning together"
            fallback="/images/learn.jpg"
          />
        </div>
        <div className="absolute inset-0 bg-[#3b1a0b]/65" />
        <div data-fade className="relative max-w-2xl text-white">
          <h2 className="text-4xl font-bold !text-white md:text-6xl">
            Learning Beyond Boundaries
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/90">
            Money should not decide who gets to learn. Discover real-world
            skills, explore new paths and grow at your own pace.
          </p>
          <a href="#learning-journey" className={`mt-9 ${btn}`}>
            Explore Our Vision
          </a>
        </div>
      </section>

      {/* Section 2 */}
      <section id="learning-journey" className="scroll-mt-20 bg-[#FFF7ED] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div data-reveal className="h-80 overflow-hidden rounded-3xl shadow-xl md:h-[560px]">
            <Photo
              id="photo-1522071820081-009f0129c71c"
              alt="Young developers working together"
              fallback="/images/earn.jpg"
              className="transition duration-700 hover:scale-105"
            />
          </div>
          <div>
            <div data-fade>
              <h2 className="text-3xl font-bold text-stone-800 md:text-5xl">
                From Learning to Earning
              </h2>
              <p className="mt-5 leading-8 text-stone-600">
                Practical projects, mentorship and skill development help you
                turn knowledge into career opportunities.
              </p>
            </div>
            <ol data-steps className="mt-9 space-y-4">
              {steps.map(([title, text], i) => (
                <li data-step key={title}>
                  <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#C2410C] font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-stone-800">{title}</h3>
                      <p className="mt-1 text-stone-600">{text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

    <LeadingTomorrow />
    </div>
  );
}