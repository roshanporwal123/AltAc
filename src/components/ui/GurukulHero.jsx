import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { BookOpen, Code2, Lightbulb, Rocket, GraduationCap, Sparkles } from "lucide-react";

const FLOATS = [
  [BookOpen, "left-[6%] top-32"], [Code2, "right-[8%] top-36"], [Lightbulb, "left-[14%] bottom-16"],
  [Rocket, "right-[15%] bottom-20"], [GraduationCap, "left-[24%] top-24"], [Sparkles, "right-[25%] top-24"],
];
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function GurukulHero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".word", { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, stagger: 0.1, duration: 0.9, ease: "power4.out" });
      gsap.fromTo(".hero-in", { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.15, delay: 0.6 });
      gsap.fromTo(".float-icon", { scale: 0 }, { scale: 1, stagger: 0.1, delay: 0.5, ease: "back.out(2)" });
      gsap.utils.toArray(".float-icon").forEach((el, i) =>
        gsap.to(el, { y: i % 2 ? 22 : -22, rotation: i % 2 ? -12 : 12, duration: 2.5 + i * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.to(".orb", { x: 80, y: 40, scale: 1.25, duration: 6, repeat: -1, yoyo: true, stagger: 1.5, ease: "sine.inOut" });
    });
    return () => mm.revert();
  }, []);

  const words = (text, color) =>
    text.split(" ").map((w) => (
      <span key={w} className="mr-3 inline-block overflow-hidden pb-2 align-bottom">
        <span className="word inline-block" style={{ color }}>{w}</span>
      </span>
    ));

  return (
    <div ref={root} className="relative overflow-hidden px-4 pb-24 pt-36 text-center"
      style={{ background: "linear-gradient(120deg,#c2410c,#be185d,#6d28d9)" }}>
      <div aria-hidden className="orb absolute -left-20 top-10 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
      <div aria-hidden className="orb absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-fuchsia-300/30 blur-3xl" />

      {FLOATS.map(([Icon, pos], i) => (
        <span key={i} aria-hidden className={`float-icon absolute hidden rounded-2xl bg-white p-3 shadow-xl md:block ${pos}`}>
          <Icon className="h-7 w-7 text-orange-600" />
        </span>
      ))}

      <div className="relative mx-auto max-w-4xl">
        <h1 className="font-serif text-5xl font-bold md:text-7xl">
          <span className="block">{words("Explore Skills.", "#ffffff")}</span>
          <span className="block">{words("Build Your Future.", "#fde68a")}</span>
        </h1>
        <p className="hero-in mx-auto mt-6 max-w-2xl text-lg font-medium" style={{ color: "#ffffff" }}>
          Learn industry-ready skills, build real-world projects and create opportunities.
        </p>
        <div className="hero-in mt-8 flex flex-wrap justify-center gap-4">
          <button onClick={() => go("market")} className="rounded-full bg-white px-7 py-3 font-semibold text-orange-700 shadow-xl transition hover:scale-105">
            Explore Courses
          </button>
          <button onClick={() => go("journey")} className="rounded-full border-2 border-white px-7 py-3 font-semibold text-white transition hover:scale-105 hover:bg-white/20">
            Discover Learning
          </button>
        </div>
      </div>
    </div>
  );
}