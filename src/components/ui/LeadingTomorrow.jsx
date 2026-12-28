import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./LeadingTomorrow.css";

gsap.registerPlugin(ScrollTrigger);

const POSTER =
  "https://images.pexels.com/photos/3182777/pexels-photo-3182777.jpeg?auto=compress&w=1600";

const cards = [
  ["01", "Learn Without Limits", "Explore knowledge without financial barriers."],
  ["02", "Create & Build", "Turn your ideas into practical projects."],
  ["03", "Grow With Purpose", "Build skills and unlock career opportunities."],
];

const words = (text) =>
  text.split(" ").map((w, i) => (
    <span className="lt-mask" key={i}>
      <span className="lt-word">{w}&nbsp;</span>
    </span>
  ));

const tilt = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(700px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale(1.04)`;
};

export default function LeadingTomorrow() {
  const root = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [load, setLoad] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, visible = false;

    const dots = Array.from({ length: window.innerWidth < 768 ? 25 : 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((a, i) => {
        a.x = (a.x + a.vx + 1) % 1;
        a.y = (a.y + a.vy + 1) % 1;
        dots.slice(i + 1).forEach((b) => {
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < 130) {
            ctx.strokeStyle = `rgba(255,190,140,${0.45 * (1 - d / 130)})`;
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        });
        ctx.fillStyle = "#fb923c";
        ctx.shadowColor = "#f97316";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(a.x * w, a.y * h, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      if (visible && !reduce) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      w = canvas.width = section.offsetWidth;
      h = canvas.height = section.offsetHeight;
      if (reduce || !visible) draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible) {
          if (!reduce) {
            setLoad(true);
            videoRef.current?.play().catch(() => {});
          }
          draw();
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(section);

    let move;
    const gctx = gsap.context(() => {
      if (reduce) return;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        })
        .from(".lt-label", { autoAlpha: 0, y: 20 })
        .from(".lt-word", { yPercent: 110, stagger: 0.12, duration: 0.8, ease: "power4.out" }, "-=0.2")
        .from(".lt-desc", { autoAlpha: 0, y: 30 }, "-=0.4")
        .from(".lt-btn", { autoAlpha: 0, x: -30, stagger: 0.15 }, "-=0.3")
        .from(".lt-card", { autoAlpha: 0, y: 60, stagger: 0.2 }, "-=0.3");

      gsap.fromTo(
        ".lt-media",
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }
      );

      const layers = gsap.utils.toArray(".lt-layer").map((el) => ({
        depth: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 0.8 }),
        y: gsap.quickTo(el, "y", { duration: 0.8 }),
      }));
      move = (e) => {
        const r = section.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach((l) => {
          l.x(px * l.depth);
          l.y(py * l.depth);
        });
      };
      section.addEventListener("pointermove", move);
    }, root);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      if (move) section.removeEventListener("pointermove", move);
      gctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="lt">
      <div className="lt-media" style={{ backgroundImage: `url(${POSTER})` }}>
        {load && !failed && (
          <video
            ref={videoRef}
            src="/videos/video3.mp4"
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="lt-overlay" />
      <div className="lt-beams" />
      <canvas ref={canvasRef} className="lt-canvas" aria-hidden="true" />

      <div className="lt-layer" data-depth="50" aria-hidden="true">
        <i className="lt-sphere s1" />
        <i className="lt-sphere s2" />
        <i className="lt-sphere s3" />
      </div>
      <div className="lt-layer" data-depth="-30" aria-hidden="true">
        <i className="lt-shape a" />
        <i className="lt-shape b" />
      </div>

      <svg className="lt-waves" viewBox="0 0 2400 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 100 C300 20 900 180 1200 100 S2100 20 2400 100 V200 H0Z" />
      </svg>

      <div className="lt-content">
        <p className="lt-label">THE ALTAC EXPERIENCE</p>
        <h2>
          <span className="lt-line">{words("Learning Today.")}</span>
          <span className="lt-line">{words("Leading Tomorrow.")}</span>
        </h2>
        <p className="lt-desc">
          At AltAc by Parallel, we turn curiosity into skills, ideas into real
          projects, and learning into meaningful opportunities. Your journey
          starts with the freedom to explore.
        </p>
        <div className="lt-actions">
          <Link to="/courses" className="lt-btn solid">Explore Our Courses</Link>
          <Link to="/how-it-works" className="lt-btn glass">Discover Our Approach</Link>
        </div>
      </div>

      <div className="lt-cards">
        {cards.map(([n, title, text]) => (
          <div className="lt-card" key={n}>
            <div className="lt-float">
              <div
                className="lt-glass"
                onPointerMove={tilt}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
              >
                <b>{n}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}