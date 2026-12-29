import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Careers', to: '/careers' },
];

const DARK_HEADER_ROUTES = ['/how-it-works', '/contact'];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDarkRoute = DARK_HEADER_ROUTES.includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const headerClasses = isDarkRoute
    ? scrolled
      ? 'bg-[#0F172A]/95 border-b border-[#B8A9FF]/16'
      : 'bg-[#0F172A]/72 border-b border-transparent'
    : scrolled
      ? 'bg-white/95 border-b border-[#172554]/10 shadow-[0_8px_28px_-22px_rgba(23,37,84,0.22)]'
      : 'bg-white/75 border-b border-transparent';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-250 ${headerClasses}`}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <Link
          to="/"
          className={`font-display text-lg md:text-[1.15rem] font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C9F5] rounded ${
            isDarkRoute ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          AltAc by Parallel
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive}
                className={`nav-link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315FEA] rounded ${
                  isDarkRoute
                    ? `nav-link-underline-dark ${isActive ? 'text-white' : 'text-[#B8C4E0] hover:text-white'}`
                    : isActive
                      ? 'text-[#315FEA]'
                      : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#315FEA] to-[#7357E8] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_10px_22px_-12px_rgba(49,95,234,0.65)] hover:shadow-[0_14px_26px_-10px_rgba(115,87,232,0.72)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C9F5]"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors shrink-0 border ${
            isDarkRoute
              ? 'text-white border-white/20 bg-[#172554]/70 hover:border-[#62C9F5]'
              : 'text-[#0F172A] border-[#172554]/16 bg-white hover:border-[#315FEA]'
          }`}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className={`md:hidden px-5 pt-3 pb-6 flex flex-col gap-1 border-b shadow-xl ${
              isDarkRoute
                ? 'bg-[#0F172A] border-[#B8A9FF]/16'
                : 'bg-white border-[#172554]/10'
            }`}
          >
            {/* {NAV_LINKS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-3 text-base font-medium border-b transition-colors ${
                    isDarkRoute
                      ? `border-white/10 ${isActive ? 'text-[#62C9F5]' : 'text-white/90 hover:text-[#62C9F5]'}`
                      : `border-[#172554]/8 ${isActive ? 'text-[#315FEA]' : 'text-[#0F172A] hover:text-[#315FEA]'}`
                  }`}
                >
                  {item.label}
                </Link>
              );
            })} */}
            {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
           return (
          <Link
             key={item.to}
             to={item.to}
             className={`py-3 text-base font-semibold border-b !opacity-100 ${
             isDarkRoute
               ? `border-white/10 ${isActive ? '!text-[#FB923C]' : '!text-white'}`
               : `border-stone-200 ${isActive ? '!text-[#C2410C]' : '!text-[#0F172A]'}`
            }`}
          >
          {item.label}
          </Link>
         );
         })}
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#315FEA] to-[#7357E8] px-6 py-3 text-sm font-medium text-white"
            >
              Contact Us
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
