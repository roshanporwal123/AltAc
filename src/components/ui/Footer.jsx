import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { prefersReducedMotion } from '../../three/webglUtils.js';

gsap.registerPlugin(ScrollTrigger);

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
];

// Configurable social links — replace `url` with your real profiles when ready.
const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: '', // e.g. 'https://wa.me/YOUR_NUMBER'
    modifier: 'footer-social-btn--whatsapp',
    floatClass: 'footer-social-float-1',
    icon: WhatsAppIcon,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: '', // e.g. 'https://instagram.com/YOUR_HANDLE'
    modifier: 'footer-social-btn--instagram',
    floatClass: 'footer-social-float-2',
    icon: InstagramIcon,
  },
  {
    id: 'x',
    label: 'Twitter / X',
    url: '', // e.g. 'https://x.com/YOUR_HANDLE'
    modifier: 'footer-social-btn--x',
    floatClass: 'footer-social-float-3',
    icon: XIcon,
  },
];

const PARTICLES = [
  { top: '14%', left: '7%', size: 5, color: 'rgba(88,197,245,0.6)' },
  { top: '26%', left: '22%', size: 3, color: 'rgba(139,124,246,0.56)' },
  { top: '64%', left: '13%', size: 4, color: 'rgba(49,95,234,0.62)' },
  { top: '18%', left: '50%', size: 3, color: 'rgba(88,197,245,0.5)' },
  { top: '76%', left: '44%', size: 4, color: 'rgba(139,124,246,0.5)' },
  { top: '30%', left: '70%', size: 5, color: 'rgba(88,197,245,0.46)' },
  { top: '16%', left: '90%', size: 3, color: 'rgba(139,124,246,0.6)' },
  { top: '70%', left: '86%', size: 4, color: 'rgba(49,95,234,0.56)' },
  { top: '48%', left: '58%', size: 3, color: 'rgba(255,255,255,0.38)' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
  },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0.72, y: 16 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.2 + i * 0.1,
      type: 'spring',
      stiffness: 260,
      damping: 18,
    },
  }),
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[24px] h-[24px]" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.9 11.9 0 0 0 5.85 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.41ZM12.07 21.84h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.68.97.98-3.59-.24-.37a9.84 9.84 0 0 1-1.51-5.29c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.86-9.9 9.86Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[23px] h-[23px]" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.48 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (prefersReducedMotion() || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.footer-particle').forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -18 : 16,
          x: idx % 3 === 0 ? 12 : -10,
          opacity: idx % 2 === 0 ? 0.9 : 0.35,
          duration: 4.4 + (idx % 4) * 1.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      gsap.from('.footer-brand-dot', {
        scale: 0.75,
        opacity: 0.55,
        duration: 1.8,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.from('.footer-divider-line', {
        scaleX: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSocialClick = (e, item) => {
    if (!item.url) {
      e.preventDefault();
      setNotice(`${item.label} link is a configurable placeholder — add your profile URL in SOCIAL_LINKS.`);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="footer-orange relative bg-[#101B3A] text-white overflow-hidden"
    >
      {/* Animated gradient top border */}
      <div aria-hidden="true" className="footer-animated-border h-[3px] w-full" />

      {/* Subtle blue-purple gradient ambient glows */}
      <div
        aria-hidden="true"
        className="footer-glow-orb-left pointer-events-none absolute -top-28 -left-24 w-[34rem] h-[25rem] rounded-full"
      />
      <div
        aria-hidden="true"
        className="footer-glow-orb-right pointer-events-none absolute -bottom-24 -right-24 w-[36rem] h-[27rem] rounded-full"
      />

      {/* Soft architectural grid & floating particles */}
      <div aria-hidden="true" className="grid-dark pointer-events-none absolute inset-0 opacity-45" />
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="footer-particle"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3.5}px ${p.color}`,
          }}
        />
      ))}

      {/* Subtle giant watermark behind copyright */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-[-2.6rem] left-1/2 -translate-x-1/2 font-display font-bold tracking-[0.2em] uppercase text-[clamp(5.5rem,16vw,13rem)] leading-none text-white/[0.025] whitespace-nowrap"
      >
        AltAc
      </span>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 pt-16 sm:pt-20 pb-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-10 lg:gap-8 items-start"
        >
          {/* Column 1 — Brand */}
          <motion.div variants={columnVariants} className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 font-display text-xl sm:text-[1.4rem] font-semibold tracking-tight text-white"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex w-10 h-10 rounded-xl bg-gradient-to-br from-[#315FEA] via-[#58C5F5] to-[#8B7CF6] p-[1.5px] shadow-[0_0_22px_rgba(88,197,245,0.38)] transition-transform duration-300 group-hover:scale-105"
              >
                <span className="flex w-full h-full items-center justify-center rounded-[10.5px] bg-[#172554] font-display text-sm font-bold text-white">
                  A
                </span>
              </span>
              <span>
                AltAc <span className="text-[#58C5F5] font-medium">by Parallel</span>
              </span>
            </Link>

            <p className="text-sm font-medium text-[#58C5F5] leading-snug">
              Alternate Academy in a Gurukul Way by Alternate Tech.
            </p>

            <p className="text-sm leading-relaxed text-[#B8C5DD] max-w-sm">
              Zero upfront tuition, hands-on mentorship, and shared outcomes capped under 10% Guru Dakshina—empowering curious learners to build real careers.
            </p>

            {/* Animated blue gradient decorative element */}
            <div className="pt-2 flex items-center gap-2.5" aria-hidden="true">
              <span className="footer-brand-bar block h-[3.5px] w-20 rounded-full shadow-[0_0_14px_rgba(88,197,245,0.58)]" />
              <span className="footer-brand-dot block h-[6px] w-[6px] rounded-full bg-[#58C5F5] shadow-[0_0_10px_#58C5F5]" />
              <span className="footer-brand-dot block h-[5px] w-[5px] rounded-full bg-[#8B7CF6] shadow-[0_0_10px_#8B7CF6]" />
            </div>
          </motion.div>

          {/* Column 2 — Quick Links */}
          <motion.div variants={columnVariants} className="lg:col-span-2 space-y-5">
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#B8C5DD]">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="footer-link-underline text-[#B8C5DD] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 — Contact Information */}
          <motion.div variants={columnVariants} className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm text-[#B8C5DD]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-lg bg-[#172554] border border-[#58C5F5]/25 text-[#58C5F5]">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#B8C5DD]/70">Email</p>
                  <p className="text-sm text-white/95 break-words">[info@altacparallel.example]</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-lg bg-[#172554] border border-[#8B7CF6]/25 text-[#8B7CF6]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#B8C5DD]/70">Location</p>
                  <p className="text-sm text-white/95">[Vijay Nagar, Indore, Madhya Pradesh]</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-lg bg-[#172554] border border-[#315FEA]/35 text-[#58C5F5]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#B8C5DD]/70">Contact</p>
                  <p className="text-sm text-white/95">[+91 9993456789]</p>
                </div>
              </li>
            </ul>

            <div className="pt-1.5">
              <Link
                to="/contact"
                className="footer-inquiry-btn group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Send an Inquiry</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#315FEA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Column 4 — Connect With Us */}
          <motion.div variants={columnVariants} className="lg:col-span-3">
            <div className="footer-connect-panel p-6 sm:p-7 flex flex-col items-center sm:items-start text-center sm:text-left space-y-5">
              <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-white">
                Connect With Us
              </h3>

              <p className="text-sm text-[#B8C5DD] leading-relaxed">
                Follow our cohorts, mentor sessions, and learner stories across our channels.
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-4 pt-1">
                {SOCIAL_LINKS.map((item, idx) => {
                  const Icon = item.icon;
                  const isExternal = Boolean(item.url);
                  return (
                    <motion.div
                      key={item.id}
                      custom={idx}
                      variants={socialVariants}
                      className={item.floatClass}
                    >
                      <a
                        href={isExternal ? item.url : `#social-${item.id}`}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        onClick={(e) => handleSocialClick(e, item)}
                        aria-label={isExternal ? `Open AltAc by Parallel on ${item.label}` : `${item.label} (placeholder link)`}
                        title={isExternal ? item.label : `${item.label} — configurable placeholder`}
                        className={`footer-social-btn ${item.modifier}`}
                      >
                        <Icon />
                      </a>
                    </motion.div>
                  );
                })}
              </div>

              {notice ? (
                <p className="text-xs text-[#58C5F5] leading-relaxed" role="status">
                  {notice}
                </p>
              ) : (
                <p className="text-xs text-[#B8C5DD]/75">
                  Configurable placeholder links until real profiles are added.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom gradient divider */}
        <div
          aria-hidden="true"
          className="footer-divider-line mt-14 h-px w-full origin-center bg-gradient-to-r from-transparent via-[#58C5F5]/65 to-transparent"
        />

        {/* Copyright bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8C5DD] text-center sm:text-left">
          <p>© 2026 AltAc by Parallel. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 text-[#B8C5DD]/90">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#8B7CF6] fill-[#8B7CF6]" aria-hidden="true" />
            <span>passion for learning</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
