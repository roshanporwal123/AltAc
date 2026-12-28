import { useEffect } from "react";
import { Link } from "react-router-dom";
import * as Lucide from "lucide-react";

const url = (key) => {
  if (key.startsWith("si:")) return `https://cdn.simpleicons.org/${key.slice(3)}`;
  const [n, v = "original"] = key.split("/");
  return `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${n}/${n}-${v}.svg`;
};

function Icons({ icons }) {
  const Icon = Lucide[icons];
  const box = "grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-md ring-1 ring-orange-100 transition group-hover:-translate-y-1";
  return (
    <div className="flex flex-wrap gap-2">
      {Icon ? <span className={box}><Icon className="text-orange-600" /></span> :
        icons.split(" ").map((k) => (
          <span key={k} className={box}><img src={url(k)} alt={k.replace("si:", "").split("/")[0]} className="h-7 w-7 object-contain" /></span>
        ))}
    </div>
  );
}

const tilt = (e) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.transform = `perspective(900px) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 7}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 7}deg)`;
};

export function Card({ course, onOpen }) {
  return (
    <div className="g-card">
      <article onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
        className="group flex h-full flex-col rounded-[2rem] rounded-tr-md border border-orange-100 bg-white p-6 transition hover:shadow-[0_20px_40px_rgba(234,88,12,0.15)]">
        <Icons icons={course.icons} />
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-orange-700">{course.category}</p>
        <h3 className="mt-1 font-serif text-xl font-bold text-[#2B2B2B]">{course.title}</h3>
        <p className="mt-2 text-sm text-stone-600">{course.desc}</p>
        <div className="my-4 flex flex-wrap gap-2">
          {course.skills.map((s) => <span key={s} className="rounded-full bg-[#FFF4E6] px-3 py-1 text-xs text-stone-700">{s}</span>)}
        </div>
        <p className="mt-auto border-t border-dashed border-orange-200 pt-3 text-xs text-stone-500">{course.level} · {course.weeks} weeks</p>
        <button onClick={() => onOpen(course)} className="mt-4 rounded-full bg-[#2B2B2B] py-3 text-sm font-semibold text-white hover:bg-orange-600">View Details</button>
      </article>
    </div>
  );
}

export function Modal({ course, onClose }) {
  useEffect(() => {
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4">
      <div role="dialog" aria-modal="true" aria-label={course.title} onClick={(e) => e.stopPropagation()}
        className="group max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-[#FFF8EE] p-7">
        <button onClick={onClose} aria-label="Close" className="ml-auto block text-[#2B2B2B]"><Lucide.X /></button>
        <Icons icons={course.icons} />
        <h2 className="mt-4 font-serif text-2xl font-bold text-[#2B2B2B]">{course.title}</h2>
        <p className="text-sm text-stone-500">{course.level} · {course.weeks} weeks · {course.mode}</p>
        <p className="mt-3 text-stone-700">{course.desc}</p>
        <ul className="mt-3 list-disc pl-5 text-stone-700">{course.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="my-4 text-sm text-stone-600">Zero upfront cost. Guru Dakshina capped at 10%.</p>
        <Link to={`/contact?course=${encodeURIComponent(course.title)}`} className="block rounded-full bg-orange-600 py-3 text-center font-semibold text-white">Express Interest</Link>
      </div>
    </div>
  );
}