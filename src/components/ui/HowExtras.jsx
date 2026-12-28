import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const PATH = ["Join", "Learn", "Build", "Earn", "Give Back"];
const LOOP = [["Learn", "50%", "0%"], ["Practise", "100%", "50%"], ["Feedback", "50%", "100%"], ["Improve", "0%", "50%"]];
const FAQ = [
  ["Do I pay anything upfront?", "No. You can begin learning without upfront fees."],
  ["When do I contribute?", "After our training helps you earn through a job, paid internship or freelance work, as per the applicable terms."],
  ["How much is Guru Dakshina?", "It is capped at 10%, according to the applicable terms."],
];

export default function HowExtras() {
  const root = useRef(null);
  const [earn, setEarn] = useState(30000);
  const [open, setOpen] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const view = (trigger) => ({ trigger, start: "top 80%", end: "bottom 20%", toggleActions: "play pause resume pause" });

      gsap.timeline({ repeat: -1, repeatDelay: 1, scrollTrigger: view(".x-path") })
        .fromTo(".x-route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 6, ease: "none" }, 0)
        .to(".x-runner", { motionPath: { path: ".x-route", align: ".x-route", alignOrigin: [0.5, 0.5] }, duration: 6, ease: "none" }, 0);

      gsap.to(".x-orbit", { rotation: 360, duration: 24, repeat: -1, ease: "none", scrollTrigger: view(".x-loop") });
      gsap.to(".x-item", { rotation: -360, duration: 24, repeat: -1, ease: "none", scrollTrigger: view(".x-loop") });
      gsap.to(".x-aurora", { xPercent: 40, yPercent: 30, scale: 1.4, duration: 7, stagger: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });

      gsap.to(".x-coin", { y: -40, rotation: 360, duration: 4, stagger: 0.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(".x-marquee", { xPercent: 0 }, { xPercent: -50, duration: 20, repeat: -1, ease: "none" });

      gsap.utils.toArray(".x-head").forEach((el) =>
        gsap.from(el, { y: 60, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
    });
    return () => mm.revert();
  }, []);

  const head = "x-head text-center font-serif text-4xl font-bold md:text-6xl";

  return (
    <div ref={root}>
      <section className="x-path bg-white px-4 py-24">
        <h2 className={head}>Your Path With AltAc</h2>
        <svg viewBox="0 0 1000 220" className="mx-auto mt-12 w-full max-w-5xl" aria-hidden>
          <path d="M40 110 C150 0 190 0 270 110 S400 220 500 110 S650 0 730 110 S880 220 960 110" fill="none" stroke="#FED7AA" strokeWidth="6" />
          <path className="x-route" d="M40 110 C150 0 190 0 270 110 S400 220 500 110 S650 0 730 110 S880 220 960 110" pathLength="1" strokeDasharray="1" fill="none" stroke="#F97316" strokeWidth="6" />
          <circle className="x-runner" cx="40" cy="110" r="14" fill="#22231D" stroke="#F97316" strokeWidth="6" />
        </svg>
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-5 text-center text-xs font-semibold md:text-lg">
          {PATH.map((p, i) => <p key={p}><span className="block text-[#F97316]">0{i + 1}</span>{p}</p>)}
        </div>
      </section>

      <section className="x-loop relative overflow-hidden bg-[#22231D] px-4 py-24 text-white">
        <span aria-hidden className="x-aurora absolute left-0 top-0 h-80 w-80 rounded-full bg-orange-500/40 blur-3xl" />
        <span aria-hidden className="x-aurora absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-pink-500/30 blur-3xl" />
        <h2 className={`relative ${head}`}>The Learning Loop</h2>
        <div className="x-orbit relative mx-auto mt-24 h-64 w-64 rounded-full border-2 border-dashed border-orange-300/60 md:h-96 md:w-96">
          {LOOP.map(([name, left, top]) => (
            <div key={name} className="x-item absolute grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-bold text-[#22231D] shadow-[0_0_30px_#f97316]" style={{ left, top }}>
              {name}
            </div>
          ))}
        </div>
        <p className="relative mt-20 text-center text-lg text-stone-300">Every round makes your skills stronger.</p>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 to-[#FFF9F0] px-4 py-24">
        {["8%", "22%", "78%", "90%"].map((left, i) => (
          <span key={left} aria-hidden className="x-coin absolute grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-2xl font-bold text-white shadow-xl" style={{ left, top: i % 2 ? "65%" : "25%" }}>₹</span>
        ))}
        <h2 className={`relative ${head}`}>Know Your Guru Dakshina</h2>
        <div className="relative mx-auto mt-10 max-w-xl rounded-[2rem] bg-white p-8 text-center shadow-2xl">
          <label htmlFor="earn" className="font-semibold">If you earn ₹{earn.toLocaleString("en-IN")}</label>
          <input id="earn" type="range" min="10000" max="150000" step="5000" value={earn} onChange={(e) => setEarn(+e.target.value)} className="mt-5 w-full accent-orange-500" />
          <p className="mt-6 text-stone-500">Maximum contribution on this amount</p>
          <p className="font-serif text-6xl font-bold text-[#F97316]">₹{(earn * 0.1).toLocaleString("en-IN")}</p>
          <p className="mt-4 text-sm text-stone-500">Illustration at the 10% cap. Actual terms apply.</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-4 py-24">
        <p aria-hidden className="x-marquee pointer-events-none absolute left-0 top-6 flex w-max whitespace-nowrap text-8xl font-black text-orange-100">
          <span>LEARN • BUILD • EARN • GIVE BACK •&nbsp;</span><span>LEARN • BUILD • EARN • GIVE BACK •&nbsp;</span>
        </p>
        <h2 className={`relative mt-16 ${head}`}>Questions, Answered</h2>
        <div className="relative mx-auto mt-10 max-w-2xl space-y-4">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="rounded-3xl border border-orange-100 bg-[#FFF9F0] px-6">
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full justify-between gap-4 py-5 text-left font-semibold">
                {q}<span className={`text-2xl text-[#F97316] transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-stone-600">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}