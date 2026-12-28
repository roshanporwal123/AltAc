// import { useEffect, useRef, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
// import gsap from 'gsap';
// import MagneticButton from '../components/ui/MagneticButton.jsx';
// import PageMeta from '../components/ui/PageMeta.jsx';
// import { SAMPLE_COURSES } from '../data/siteData.js';
// import { prefersReducedMotion } from '../three/webglUtils.js';

// const STORAGE_KEY = 'altac_contact_inquiries';

// export default function ContactPage() {
//   const [searchParams] = useSearchParams();
//   const initialCourse = searchParams.get('course') || '';
//   const pageRef = useRef(null);

//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     courseInterest: initialCourse,
//     message: '',
//   });
//   const [errors, setErrors] = useState({});
//   const [submitted, setSubmitted] = useState(false);

//   useEffect(() => {
//     if (initialCourse) {
//       setForm((prev) => ({ ...prev, courseInterest: initialCourse }));
//     }
//   }, [initialCourse]);

//   useEffect(() => {
//     if (prefersReducedMotion() || !pageRef.current) return;
//     const ctx = gsap.context(() => {
//       gsap.from('.contact-in', {
//         y: 26,
//         opacity: 0,
//         duration: 0.78,
//         stagger: 0.09,
//         ease: 'power3.out',
//         clearProps: 'transform,opacity',
//       });
//     }, pageRef);
//     return () => ctx.revert();
//   }, []);

//   const validate = () => {
//     const next = {};
//     if (!form.name.trim() || form.name.trim().length < 2) {
//       next.name = 'Please enter your full name.';
//     }
//     if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
//       next.email = 'Please enter a valid email address.';
//     }
//     if (form.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())) {
//       next.phone = 'Please enter a valid phone number or leave it blank.';
//     }
//     if (!form.message.trim() || form.message.trim().length < 10) {
//       next.message = 'Please share a brief message (at least 10 characters).';
//     }
//     return next;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setErrors({});
//     try {
//       const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
//       const updated = [
//         { ...form, submittedAt: new Date().toISOString() },
//         ...(Array.isArray(existing) ? existing : []),
//       ];
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 20)));
//     } catch {
//       // Ignore storage quota errors in restricted environments
//     }
//     setSubmitted(true);
//   };

//   const resetForm = () => {
//     setForm({ name: '', email: '', phone: '', courseInterest: '', message: '' });
//     setErrors({});
//     setSubmitted(false);
//   };

//   const inputBase =
//     'w-full rounded-xl bg-[#F8FAFF] border border-[#172554]/14 px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:bg-white focus:border-[#315FEA] focus:ring-4 focus:ring-[#315FEA]/18 transition-all';

//   return (
//     <div
//       ref={pageRef}
//       className="relative min-h-screen bg-gradient-to-br from-[#0F172A] via-[#121D3E] to-[#172554] text-white pt-24 sm:pt-28 pb-24 overflow-hidden"
//     >
//       <PageMeta
//         title="Contact Us – AltAc by Parallel"
//         description="Get in touch with AltAc by Parallel to ask about sample courses, mentorship, partner internships, or our zero upfront fee Guru Dakshina model."
//       />

//       <div
//         aria-hidden="true"
//         className="blob-drift-a absolute -top-20 -left-24 w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(49,95,234,0.28),transparent_70%)] pointer-events-none"
//       />
//       <div
//         aria-hidden="true"
//         className="blob-drift-b absolute bottom-0 -right-24 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(115,87,232,0.24),transparent_70%)] pointer-events-none"
//       />
//       <div aria-hidden="true" className="absolute inset-0 grid-dark opacity-70 pointer-events-none" />

//       <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
//           {/* Left Info Column */}
//           <div className="lg:col-span-5 space-y-8">
//             <div className="contact-in">
//               <p className="text-sm font-medium text-[#62C9F5] mb-3">Contact Us</p>
//               <h1 className="font-display font-semibold tracking-tight leading-[1.06] text-[clamp(2.4rem,4.8vw,3.75rem)] text-white">
//                 Start the <span className="text-gradient-dark">Conversation.</span>
//               </h1>
//               <p className="mt-5 text-base text-[#CBD5E1] leading-relaxed">
//                 Have questions about our Gurukul learning model, sample course tracks, internships, or mentoring? Send us a note and our team will respond once official contact channels are connected.
//               </p>
//             </div>

//             <div className="contact-in space-y-5 pt-6 hairline-dark-t">
//               <div className="flex items-start gap-4">
//                 <span className="animate-gentle-float inline-flex w-10 h-10 rounded-xl bg-[#172554] border border-[#62C9F5]/30 items-center justify-center text-[#62C9F5] shrink-0">
//                   <Mail className="w-4 h-4" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <p className="text-xs text-[#94A3B8]">Email</p>
//                   <p className="text-sm sm:text-base text-white font-medium mt-0.5">
//                     [your-email@domain-placeholder]
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="animate-gentle-float inline-flex w-10 h-10 rounded-xl bg-[#172554] border border-[#B8A9FF]/30 items-center justify-center text-[#B8A9FF] shrink-0">
//                   <Phone className="w-4 h-4" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <p className="text-xs text-[#94A3B8]">Phone</p>
//                   <p className="text-sm sm:text-base text-white font-medium mt-0.5">
//                     [+00 000 000 0000 placeholder]
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <span className="animate-gentle-float inline-flex w-10 h-10 rounded-xl bg-[#172554] border border-[#62C9F5]/30 items-center justify-center text-[#62C9F5] shrink-0">
//                   <MapPin className="w-4 h-4" aria-hidden="true" />
//                 </span>
//                 <div>
//                   <p className="text-xs text-[#94A3B8]">Location</p>
//                   <p className="text-sm sm:text-base text-white font-medium mt-0.5">
//                     [City, State / Region placeholder]
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-in pt-6 hairline-dark-t">
//               <p className="text-xs text-[#94A3B8] mb-3">Social Channels (Placeholders)</p>
//               <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#CBD5E1]">
//                 <a href="#social-linkedin" onClick={(e) => e.preventDefault()} className="hover:text-[#62C9F5] transition-colors">
//                   LinkedIn [placeholder]
//                 </a>
//                 <a href="#social-x" onClick={(e) => e.preventDefault()} className="hover:text-[#62C9F5] transition-colors">
//                   X / Twitter [placeholder]
//                 </a>
//                 <a href="#social-instagram" onClick={(e) => e.preventDefault()} className="hover:text-[#B8A9FF] transition-colors">
//                   Instagram [placeholder]
//                 </a>
//                 <a href="#social-youtube" onClick={(e) => e.preventDefault()} className="hover:text-[#B8A9FF] transition-colors">
//                   YouTube [placeholder]
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Right White Form Card with Animated Blue/Violet Focus Underlines */}
//           <div className="lg:col-span-7 contact-in">
//             <div className="rounded-3xl bg-[#FFFFFF] text-[#0F172A] border border-[#E8F0FF] p-7 sm:p-10 shadow-[0_32px_70px_-28px_rgba(0,0,0,0.58)]">
//               {submitted ? (
//                 <div className="py-12 text-center space-y-5">
//                   <div className="mx-auto w-14 h-14 rounded-full bg-[#E8F0FF] border border-[#315FEA]/25 flex items-center justify-center">
//                     <CheckCircle2 className="w-7 h-7 text-[#315FEA]" aria-hidden="true" />
//                   </div>
//                   <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
//                     Inquiry Saved Locally
//                   </h2>
//                   <p className="text-sm sm:text-base text-[#334155] max-w-md mx-auto leading-relaxed">
//                     Thank you, {form.name}. Your message has been captured in this browser session as a preview submission. Connect your preferred form endpoint or email service when launching live.
//                   </p>
//                   <div className="pt-4">
//                     <MagneticButton onClick={resetForm} variant="secondary">
//                       Send Another Message
//                     </MagneticButton>
//                   </div>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} noValidate className="space-y-6">
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A] mb-2">
//                         Name <span className="text-[#7357E8]">*</span>
//                       </label>
//                       <div className="input-focus-line">
//                         <input
//                           id="contact-name"
//                           type="text"
//                           value={form.name}
//                           onChange={(e) => setForm({ ...form, name: e.target.value })}
//                           placeholder="Your full name"
//                           autoComplete="name"
//                           aria-invalid={Boolean(errors.name)}
//                           className={inputBase}
//                         />
//                       </div>
//                       {errors.name && <p className="mt-1.5 text-xs text-[#C2415E]">{errors.name}</p>}
//                     </div>

//                     <div>
//                       <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A] mb-2">
//                         Email <span className="text-[#7357E8]">*</span>
//                       </label>
//                       <div className="input-focus-line">
//                         <input
//                           id="contact-email"
//                           type="email"
//                           value={form.email}
//                           onChange={(e) => setForm({ ...form, email: e.target.value })}
//                           placeholder="you@example.com"
//                           autoComplete="email"
//                           aria-invalid={Boolean(errors.email)}
//                           className={inputBase}
//                         />
//                       </div>
//                       {errors.email && <p className="mt-1.5 text-xs text-[#C2415E]">{errors.email}</p>}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0F172A] mb-2">
//                         Phone
//                       </label>
//                       <div className="input-focus-line">
//                         <input
//                           id="contact-phone"
//                           type="tel"
//                           value={form.phone}
//                           onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                           placeholder="Optional phone number"
//                           autoComplete="tel"
//                           aria-invalid={Boolean(errors.phone)}
//                           className={inputBase}
//                         />
//                       </div>
//                       {errors.phone && <p className="mt-1.5 text-xs text-[#C2415E]">{errors.phone}</p>}
//                     </div>

//                     <div>
//                       <label htmlFor="contact-course" className="block text-sm font-medium text-[#0F172A] mb-2">
//                         Course Interest
//                       </label>
//                       <div className="input-focus-line">
//                         <select
//                           id="contact-course"
//                           value={form.courseInterest}
//                           onChange={(e) => setForm({ ...form, courseInterest: e.target.value })}
//                           className={`${inputBase} cursor-pointer`}
//                         >
//                           <option value="">Select a sample track (optional)</option>
//                           {SAMPLE_COURSES.map((course) => (
//                             <option key={course.id} value={course.title}>
//                               {course.title}
//                             </option>
//                           ))}
//                           <option value="General Inquiry / Career Guidance">
//                             General Inquiry / Career Guidance
//                           </option>
//                           <option value="Partner Company / Mentorship">
//                             Partner Company / Mentorship
//                           </option>
//                         </select>
//                       </div>
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A] mb-2">
//                       Message <span className="text-[#7357E8]">*</span>
//                     </label>
//                     <div className="input-focus-line">
//                       <textarea
//                         id="contact-message"
//                         rows={5}
//                         value={form.message}
//                         onChange={(e) => setForm({ ...form, message: e.target.value })}
//                         placeholder="Tell us what you are curious to learn, your background, or how we can help..."
//                         aria-invalid={Boolean(errors.message)}
//                         className={`${inputBase} resize-y`}
//                       />
//                     </div>
//                     {errors.message && <p className="mt-1.5 text-xs text-[#C2415E]">{errors.message}</p>}
//                   </div>

//                   <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                     <p className="text-xs text-[#475569]">
//                       Preview form — submissions save locally until connected to your backend.
//                     </p>
//                     <MagneticButton type="submit" variant="primary">
//                       Submit Message
//                       <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
//                     </MagneticButton>
//                   </div>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import gsap from 'gsap';
import PageMeta from '../components/ui/PageMeta.jsx';
import { SAMPLE_COURSES } from '../data/siteData.js';
import { prefersReducedMotion } from '../three/webglUtils.js';

const STORAGE_KEY = 'altac_contact_inquiries';
const EMPTY = { name: '', email: '', phone: '', courseInterest: '', message: '' };
const INFO = [
  [Mail, 'Email', 'info@altacparallel.example', 'mailto:info@altacparallel.example'],
  [MapPin, 'Location', 'Vijay Nagar, Indore, Madhya Pradesh', 'https://maps.google.com/?q=Vijay+Nagar+Indore'],
  [Phone, 'Contact', '+91 9993456789', 'tel:+919993456789'],
];
const SOCIAL = [
  ['whatsapp', 'https://wa.me/919993456789'],
  ['instagram', '#'],
  ['x', '#'],
];
const inputBase =
  'mt-2 w-full rounded-xl bg-[#FBF7F2] border border-stone-200 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:bg-white focus:border-[#C2300B] focus:ring-4 focus:ring-[#C2300B]/15 transition-all';
const BTN =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#C2300B] px-7 py-3 text-sm font-semibold text-white transition hover:scale-105 hover:bg-[#9F2708]';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCourse = searchParams.get('course') || '';
  const pageRef = useRef(null);
  const [form, setForm] = useState({ ...EMPTY, courseInterest: initialCourse });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCourse) setForm((prev) => ({ ...prev, courseInterest: initialCourse }));
  }, [initialCourse]);

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-in', {
        y: 26, opacity: 0, duration: 0.78, stagger: 0.09,
        ease: 'power3.out', clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number or leave it blank.';
    if (form.message.trim().length < 10) next.message = 'Please share a brief message (at least 10 characters).';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const updated = [
        { ...form, submittedAt: new Date().toISOString() },
        ...(Array.isArray(existing) ? existing : []),
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 20)));
    } catch {
      // Ignore storage errors in restricted environments
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(EMPTY);
    setErrors({});
    setSubmitted(false);
  };

  const bind = (name) => ({
    id: `contact-${name}`,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    'aria-invalid': Boolean(errors[name]),
  });

  const label = (name, text, required) => (
    <label htmlFor={`contact-${name}`} className="block text-sm font-medium text-stone-800">
      {text} {required && <span className="text-[#C2300B]">*</span>}
    </label>
  );

  const error = (name) => errors[name] && <p className="mt-1.5 text-xs text-red-600">{errors[name]}</p>;

  const input = (name, text, type, placeholder, autoComplete, required) => (
    <div>
      {label(name, text, required)}
      <input {...bind(name)} type={type} placeholder={placeholder} autoComplete={autoComplete} className={inputBase} />
      {error(name)}
    </div>
  );

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-hidden bg-[#FBF7F2] text-stone-800 pt-32 pb-24">
      <PageMeta
        title="Contact Us – AltAc by Parallel"
        description="Get in touch with AltAc by Parallel to ask about courses, mentorship, internships, or our zero upfront fee Guru Dakshina model."
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-[#2A1A17]" />
      <div aria-hidden="true" className="blob-drift-a absolute -top-20 -left-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18),transparent_70%)] pointer-events-none" />
      <div aria-hidden="true" className="blob-drift-b absolute bottom-0 -right-24 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(194,48,11,0.14),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-8 lg:col-span-5">
          <div className="contact-in">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#C2300B]">Contact Us</p>
            <h1 className="font-display text-[clamp(2.4rem,4.8vw,3.75rem)] font-semibold leading-[1.06] tracking-tight" style={{ color: '#22231D' }}>
              Start the <span className="text-[#C2300B]">Conversation.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-600">
              Have questions about our Gurukul learning model, courses, internships, or mentoring? Send us a note.
            </p>
          </div>

          <div className="contact-in space-y-5 border-t border-stone-200 pt-6">
            {INFO.map(([Icon, title, value, href]) => (
              <a key={title} href={href} className="group flex items-start gap-4">
                <span className="animate-gentle-float inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-[#C2300B] group-hover:bg-[#C2300B] group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs uppercase text-stone-500">{title}</span>
                  <span className="text-sm font-medium text-stone-800 sm:text-base">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="contact-in border-t border-stone-200 pt-6">
            <p className="mb-4 text-sm font-bold uppercase tracking-wide">Connect with us</p>
            <div className="flex gap-4">
              {SOCIAL.map(([name, href]) => (
                <a key={name} href={href} aria-label={name} className="grid h-14 w-14 place-items-center rounded-full bg-[#C2300B] transition hover:-translate-y-1">
                  <img src={`https://cdn.simpleicons.org/${name}/white`} alt="" className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-in lg:col-span-7">
          <div className="rounded-3xl border border-stone-100 bg-white p-7 shadow-[0_32px_70px_-28px_rgba(124,45,18,0.3)] sm:p-10">
            {submitted ? (
              <div className="space-y-5 py-12 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-[#C2300B]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold sm:text-3xl" style={{ color: '#22231D' }}>Inquiry Saved Locally</h2>
                <p className="mx-auto max-w-md text-stone-600">
                  Thank you, {form.name}. Your message has been saved in this browser as a preview submission.
                </p>
                <button type="button" onClick={resetForm} className={BTN}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {input('name', 'Name', 'text', 'Your full name', 'name', true)}
                  {input('email', 'Email', 'email', 'you@example.com', 'email', true)}
                  {input('phone', 'Phone', 'tel', 'Optional phone number', 'tel')}
                  <div>
                    {label('courseInterest', 'Course Interest')}
                    <select {...bind('courseInterest')} className={`${inputBase} cursor-pointer`}>
                      <option value="">Select a sample track (optional)</option>
                      {initialCourse && !SAMPLE_COURSES.some((c) => c.title === initialCourse) && (
                        <option value={initialCourse}>{initialCourse}</option>
                      )}
                      {SAMPLE_COURSES.map((course) => (
                        <option key={course.id} value={course.title}>{course.title}</option>
                      ))}
                      <option value="General Inquiry / Career Guidance">General Inquiry / Career Guidance</option>
                      <option value="Partner Company / Mentorship">Partner Company / Mentorship</option>
                    </select>
                  </div>
                </div>

                <div>
                  {label('message', 'Message', true)}
                  <textarea {...bind('message')} rows={5} placeholder="Tell us what you are curious to learn, your background, or how we can help..." className={`${inputBase} resize-y`} />
                  {error('message')}
                </div>

                <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-stone-500">Preview form: submissions save locally until connected to your backend.</p>
                  <button type="submit" className={BTN}>
                    Submit Message <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
