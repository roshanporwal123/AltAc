import { useEffect, useRef, useState } from 'react';

const rows = [
  ['Upfront fee', 'Usually paid before joining', 'Zero'],
  ['When you pay', 'Whether you earn or not', 'Only after you start earning'],
  ['Contribution', 'Fixed course fee', 'Under 10% of earnings'],
  ['Practical work', 'Varies by course', 'Internships with partner companies'],
  ['Access to lessons', 'Often time-limited', 'Even after the program ends'],
];

export default function WhyAltAc() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const anim = (delay, from) => ({
    opacity: show ? 1 : 0,
    transform: show ? 'none' : from,
    transition: `all .7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
  });

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="text-center mb-12" style={anim(0, 'translateY(40px)')}>
          <p className="text-sm font-bold text-[#C2410C] mb-3">Why AltAc</p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight leading-tight text-[#1C1917]">
            Learning that puts <span className="text-[#C2410C]">you first.</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#FED7AA] shadow-lg" style={anim(150, 'scale(0.92)')}>
          <table className="w-full min-w-[600px] text-left text-[15px]">
            <thead>
              <tr className="bg-[#FFF7ED] text-[#1C1917]">
                <th className="p-5">Feature</th>
                <th className="p-5">Typical Paid Course</th>
                <th className="p-5 bg-[#C2410C] text-white">AltAc by Parallel</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, other, altac], i) => (
                <tr
                  key={feature}
                  className="group border-t border-[#FED7AA] hover:bg-[#FFF7ED]"
                  style={anim(350 + i * 150, 'translateX(-40px)')}
                >
                  <td className="p-5 font-semibold text-[#1C1917]">{feature}</td>
                  <td className="p-5 text-[#57534E]">{other}</td>
                  <td className="p-5 font-semibold text-[#9A3412]">
                    <span
                      className="mr-2 inline-block transition-transform group-hover:scale-150"
                      style={anim(600 + i * 150, 'scale(0)')}
                    >
                      ✓
                    </span>
                    {altac}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}