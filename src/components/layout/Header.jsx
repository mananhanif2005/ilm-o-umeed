import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, ArrowRight, Menu, X, GraduationCap } from 'lucide-react';
import { TOP_NAVBAR_SYNC_EVENT } from './TopNavbar';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Early Years', href: '/academics/early-years' },
      { label: 'Primary & Middle', href: '/academics/primary' },
      { label: 'High School', href: '/academics/high-school' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
    children: [
      { label: 'How to Apply', href: '/admissions/apply' },
      { label: 'Fee Structure', href: '/admissions/fees' },
      { label: 'Scholarships', href: '/admissions/scholarships' },
    ],
  },
  {
    label: 'Campus',
    href: '/campus',
    children: [
      { label: 'Facilities', href: '/campus/facilities' },
      { label: 'Labs & Library', href: '/campus/labs' },
      { label: 'Gallery', href: '/campus/gallery' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [topOffset, setTopOffset] = useState(41);
  const [activePath, setActivePath] = useState('/');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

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
    if (typeof window !== 'undefined' && window.location?.pathname) {
      setActivePath(window.location.pathname || '/');
    }
  }, []);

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
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo (Left) */}
        <motion.a
          href="/"
          onClick={() => setActivePath('/')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="w-11 h-11 rounded-xl bg-[#041E42] border border-[#FFD700]/50 flex items-center justify-center shadow-sm">
            <GraduationCap className="w-6 h-6 text-[#FFD700]" />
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
            const isActive = activePath === item.href;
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
          <motion.a
            href="/book-tour"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFD700] text-[#041E42] font-bold text-sm shadow-md hover:bg-[#ffdf33] transition-colors"
          >
            <span>Book a Tour</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>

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

      {/* Mobile Nav Drawer (Right-aligned trigger, Left-aligned text) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#041E42] text-white border-t border-[#FFD700]/30 shadow-2xl"
          >
            <div className="px-5 py-5 flex flex-col gap-1.5 text-left">
              {NAV_ITEMS.map((item) => {
                const isActive = activePath === item.href;
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <div key={item.label} className="border-b border-white/10 last:border-none pb-1.5">
                    <div className="flex items-center justify-between">
                      <a
                        href={item.href}
                        onClick={() => {
                          setActivePath(item.href);
                          if (!hasChildren) setMobileOpen(false);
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
                          className="p-2.5 text-[#FFD700]"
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
                          className="overflow-hidden pl-4 flex flex-col gap-1 text-left"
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

              <a
                href="/book-tour"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFD700] text-[#041E42] font-bold text-sm text-left"
              >
                <span>Book a Tour</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}