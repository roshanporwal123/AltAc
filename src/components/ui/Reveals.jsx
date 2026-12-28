import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export const isLowPower = () => window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;

function Reveal({ src, alt, className = "relative", from, to, duration = 1.6, delay = 0, zoom = 1.25, curtain, eager, parallax = true }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ delay, defaults: { duration, ease: "power4.inOut" }, scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
      if (from) tl.fromTo(".clip", { clipPath: from }, { clipPath: to }, 0);
      tl.fromTo("img", { scale: zoom }, { scale: 1, duration: duration + 0.6, ease: "power2.out" }, 0);
      if (curtain) tl.fromTo(".curtain", { scaleY: 1 }, { scaleY: 0, transformOrigin: "bottom" }, 0.35);
      if (parallax && !isLowPower()) {
        gsap.fromTo(".mover", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
      }
    });
    return () => mm.revert();
  }, [from, to, duration, delay, zoom, curtain, parallax]);

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div className="clip absolute inset-0 overflow-hidden bg-gradient-to-br from-orange-200 to-orange-500">
        <div className="mover absolute inset-x-0 -inset-y-[7%]">
          <div className="h-full w-full transition-transform duration-700 hover:scale-105">
            <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
              onError={(e) => (e.currentTarget.style.visibility = "hidden")} className="h-full w-full object-cover" />
          </div>
        </div>
        {curtain && <span aria-hidden className="curtain absolute inset-0 bg-[#F97316]" style={{ transform: "scaleY(0)" }} />}
      </div>
    </div>
  );
}

const FULL = "inset(0% 0% 0% 0%)";

export const CircleReveal = (p) => <Reveal from="circle(0% at 50% 50%)" to="circle(75% at 50% 50%)" {...p} />;
export const CurtainReveal = (p) => <Reveal from="inset(0% 0% 100% 0%)" to={FULL} curtain {...p} />;
export const ZoomReveal = (p) => <Reveal from="inset(100% 0% 0% 0%)" to={FULL} zoom={1.35} {...p} />;
export const ParallaxImage = (p) => <Reveal zoom={1.1} {...p} />;
export const DiagonalReveal = (p) => (
  <Reveal from="polygon(0% 0%, 0% 0%, -40% 100%, -40% 100%)" to="polygon(0% 0%, 140% 0%, 100% 100%, -40% 100%)" {...p} />
);
export const HorizontalReveal = (p) => <Reveal from="inset(0% 0% 0% 100%)" to={FULL} {...p} />;

export const LayeredReveal = ({ back, front }) => (
  <div className="relative pb-16 pr-10">
    <div aria-hidden className="absolute -inset-6 rounded-full bg-orange-300/50 blur-3xl" />
    <CurtainReveal {...back} className="relative aspect-[4/5] rounded-3xl" />
    <CircleReveal {...front} duration={2.2} delay={0.5} className="absolute bottom-0 right-0 aspect-square w-1/2 rounded-3xl shadow-2xl" />
  </div>
);