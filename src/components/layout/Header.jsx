import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import crest from '../../assets/images/ilm-o-umeed-crest.png';
import { TOP_NAVBAR_SYNC_EVENT } from './TopNavbar';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  {
    label: 'Academics',
    href: '#academics',
    children: [
      { label: 'Early Years', href: '#program-pre-primary' },
      { label: 'Primary & Middle', href: '#program-primary' },
      { label: 'High School', href: '#program-high-school' },
    ],
  },
  {
    label: 'Admissions',
    href: '#admissions',
    children: [
      { label: 'How to Apply', href: '#admissions' },
      { label: 'Fee Structure', href: '#admissions' },
      { label: 'Scholarships', href: '#admissions' },
    ],
  },
  {
    label: 'Campus',
    href: '#campus',
    children: [
      { label: 'Facilities', href: '#campus' },
      { label: 'Labs & Library', href: '#campus' },
      { label: 'Gallery', href: '#campus' },
    ],
  },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [topOffset, setTopOffset] = useState(41);
  const [activePath, setActivePath] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash || '#hero' : '#hero'
  );
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourSubmitted, setTourSubmitted] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    const handleSync = (e) => {
      const { height, hidden } = e.detail || {};
      setTopOffset(hidden ? 0 : height || 41);
    };

    window.addEventListener(TOP_NAVBAR_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(TOP_NAVBAR_SYNC_EVENT, handleSync);
  }, []);

  useEffect(() => {
    if (!tourOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') setTourOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [tourOpen]);

  const openTourPopup = () => {
    setTourSubmitted(false);
    setMobileOpen(false);
    setTourOpen(true);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ top: `${topOffset}px` }}
      className={`fixed left-0 right-0 z-40 transition-[background-color,box-shadow,border-color,top] duration-300 font-sans ${
        scrolled
          ? 'bg-gradient-to-r from-[#041E42]/95 via-[#09326C]/95 to-[#041E42]/95 backdrop-blur-md shadow-lg border-b border-[#FFD700]/30 text-white'
          : 'bg-transparent text-[#041E42]'
      }`}
    >
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo (Left) */}
        <motion.a
          href="#hero"
          onClick={() => setActivePath('#hero')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="w-11 h-11 rounded-xl bg-[#041E42] border border-[#FFD700]/50 flex items-center justify-center shadow-sm">
            <img src={crest} alt="Ilm-o-Umeed logo" className="w-9 h-9 object-contain" />
          </span>
          <div className="leading-tight text-left">
            <div className={`text-base sm:text-lg font-bold tracking-tight ${scrolled ? 'text-white' : 'text-[#041E42]'}`}>
              Ilm-o-Umeed
            </div>
            <div className={`text-[11px] font-medium ${scrolled ? 'text-[#FFD700]' : 'text-[#09326C]'}`}>
              School & Academy
            </div>
          </div>
        </motion.a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePath === item.href ||
              item.children?.some((child) => child.href === activePath);
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <motion.a
                  href={item.href}
                  onClick={() => setActivePath(item.href)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1 transition-colors ${
                    isActive
                      ? 'text-white'
                      : scrolled
                      ? 'text-slate-100 hover:text-[#FFD700]'
                      : 'text-[#041E42] hover:text-[#09326C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#041E42] border border-[#FFD700]/40 -z-10"
                    />
                  )}
                  <span>{item.label}</span>
                  {hasChildren && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </motion.a>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {hasChildren && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-2 w-52 z-50"
                    >
                      <div className="rounded-2xl bg-[#041E42] text-white border border-[#FFD700]/30 shadow-xl py-2 px-1.5 text-left">
                        {item.children.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setActivePath(sub.href)}
                            className="block px-3.5 py-2 rounded-xl text-sm text-slate-100 hover:bg-white/10 hover:text-[#FFD700] transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right Side: CTA (Desktop) + Mobile Trigger (Right) */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={openTourPopup}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFD700] text-[#041E42] font-bold text-sm shadow-md hover:bg-[#ffdf33] transition-colors"
          >
            <span>Book a Tour</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          {/* Mobile Menu Button (Right side) */}
          <motion.button
            type="button"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              scrolled
                ? 'bg-white/10 border-[#FFD700]/40 text-[#FFD700]'
                : 'bg-[#041E42] border-[#041E42] text-[#FFD700]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden"
          >
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-0 bg-[#041E42]/45"
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-full z-20 max-h-[calc(100dvh-5rem)] w-[min(88vw,22rem)] overflow-y-auto border-t border-[#FFD700]/30 bg-[#041E42] text-left text-white shadow-2xl"
            >
            <div className="px-5 py-5 flex flex-col items-stretch gap-1.5 text-left">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activePath === item.href ||
                  item.children?.some((child) => child.href === activePath);
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <div key={item.label} className="border-b border-white/10 last:border-none pb-1.5">
                    <div className="flex items-center justify-between">
                      <a
                        href={item.href}
                        onClick={() => {
                          setActivePath(item.href);
                          setMobileOpen(false);
                        }}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-left text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#FFD700] text-[#041E42]'
                            : 'text-white hover:text-[#FFD700]'
                        }`}
                      >
                        {item.label}
                      </a>

                      {hasChildren && (
                        <button
                          type="button"
                          aria-label={`Expand ${item.label}`}
                          onClick={() =>
                            setMobileExpanded(isExpanded ? null : item.label)
                          }
                          className="ml-auto p-2.5 text-[#FFD700]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {hasChildren && isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pl-4 flex flex-col items-stretch gap-1 text-left"
                        >
                          {item.children.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={() => {
                                setActivePath(sub.href);
                                setMobileOpen(false);
                              }}
                              className="py-2 px-3 rounded-lg text-sm text-slate-200 hover:text-[#FFD700] text-left"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={openTourPopup}
                className="mt-3 inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFD700] text-[#041E42] font-bold text-sm text-left"
              >
                <span>Book a Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {tourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:px-6"
            role="presentation"
          >
            <button
              type="button"
              aria-label="Close tour booking popup"
              onClick={() => setTourOpen(false)}
              className="absolute inset-0 bg-[#041E42]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="tour-popup-title"
              className="relative z-10 w-full max-w-lg max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-[1.75rem] bg-white text-[#041E42] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setTourOpen(false)}
                className="absolute right-4 top-4 z-20 w-10 h-10 rounded-full bg-[#041E42]/8 text-[#041E42] flex items-center justify-center hover:bg-[#041E42]/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {tourSubmitted ? (
                <div className="px-7 py-12 sm:px-10 text-center">
                  <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#FFD700] flex items-center justify-center">
                    <span className="text-3xl">✓</span>
                  </div>
                  <h2 id="tour-popup-title" className="text-2xl sm:text-3xl font-bold">
                    Tour Request Sent
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600">
                    Thank you. Our admissions team will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTourOpen(false)}
                    className="mt-7 inline-flex items-center justify-center rounded-full bg-[#041E42] px-6 py-3 text-sm font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="rounded-t-[1.75rem] bg-[#041E42] px-7 pb-7 pt-8 pr-16 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD700]">
                      Visit our campus
                    </p>
                    <h2 id="tour-popup-title" className="mt-2 text-2xl sm:text-3xl font-bold">
                      Book a School Tour
                    </h2>
                  </div>

                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      setTourSubmitted(true);
                    }}
                    className="px-7 py-7 sm:px-8"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="text-sm font-semibold text-[#041E42]">
                        Parent Name
                        <input
                          required
                          type="text"
                          name="parentName"
                          placeholder="Your name"
                          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#09326C] focus:ring-2 focus:ring-[#09326C]/10"
                        />
                      </label>
                      <label className="text-sm font-semibold text-[#041E42]">
                        Phone Number
                        <input
                          required
                          type="tel"
                          name="phone"
                          placeholder="+92 300 1234567"
                          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#09326C] focus:ring-2 focus:ring-[#09326C]/10"
                        />
                      </label>
                    </div>

                    <label className="mt-4 block text-sm font-semibold text-[#041E42]">
                      Email Address
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#09326C] focus:ring-2 focus:ring-[#09326C]/10"
                      />
                    </label>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="text-sm font-semibold text-[#041E42]">
                        Preferred Date
                        <input
                          required
                          type="date"
                          name="date"
                          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#09326C] focus:ring-2 focus:ring-[#09326C]/10"
                        />
                      </label>
                      <label className="text-sm font-semibold text-[#041E42]">
                        Student Grade
                        <select
                          required
                          name="grade"
                          defaultValue=""
                          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#09326C] focus:ring-2 focus:ring-[#09326C]/10"
                        >
                          <option value="" disabled>Select grade</option>
                          <option>Pre-Primary</option>
                          <option>Primary</option>
                          <option>Middle</option>
                          <option>High School</option>
                        </select>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD700] px-5 py-3.5 text-sm font-bold text-[#041E42] shadow-md transition hover:bg-[#ffdf33]"
                    >
                      <span>Request a Tour</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}