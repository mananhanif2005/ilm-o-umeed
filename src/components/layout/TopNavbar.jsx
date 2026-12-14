import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa';

export const TOP_NAVBAR_SYNC_EVENT = 'ilm-top-navbar-sync';

const TopNavbar = () => {
  const [hidden, setHidden] = useState(false);
  const barRef = useRef(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (latest > 50 && latest > previous) {
      setHidden(true);
    } else if (latest <= 50 || latest < previous) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const broadcast = (isHidden = hidden) => {
      const height = el.getBoundingClientRect().height || 41;
      window.dispatchEvent(
        new CustomEvent(TOP_NAVBAR_SYNC_EVENT, {
          detail: { height, hidden: isHidden },
        })
      );
    };

    broadcast(hidden);

    const observer = new ResizeObserver(() => broadcast(hidden));
    observer.observe(el);

    return () => observer.disconnect();
  }, [hidden]);

  const socialLinks = [
    { icon: FaFacebookF, href: '#facebook', label: 'Facebook' },
    { icon: FaYoutube, href: '#youtube', label: 'YouTube' },
    { icon: FaInstagram, href: '#instagram', label: 'Instagram' },
    { icon: FaLinkedinIn, href: '#linkedin', label: 'LinkedIn' },
  ];

  return (
    <motion.div
      ref={barRef}
      animate={{
        y: hidden ? '-100%' : '0%',
        opacity: hidden ? 0 : 1,
      }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full fixed top-0 left-0 right-0 bg-gradient-to-r from-[#041E42] via-[#09326C] to-[#041E42] text-white border-b border-[#FFD700]/30 z-50 font-sans"
    >
      <div className="max-w-[1600px] mx-auto px-3 sm:px-8 lg:px-12 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 text-xs sm:text-[13px]">

        {/* Contact Information */}
        <div className="w-full sm:w-auto flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6">
          <a
            href="tel:+923001234567"
            className="flex items-center gap-2 whitespace-nowrap hover:text-[#FFD700] transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-[#FFD700]/15 border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium tracking-wide">+92 300 1234567</span>
          </a>

          <a
            href="mailto:info@ilmoumeed.edu.pk"
            className="flex items-center gap-2 whitespace-nowrap hover:text-[#FFD700] transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-[#FFD700]/15 border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium tracking-wide">info@ilmoumeed.edu.pk</span>
          </a>

          <span className="hidden lg:inline-block h-4 w-[1px] bg-white/25" />

          <div className="hidden md:flex items-center gap-2 text-slate-100">
            <span className="w-6 h-6 rounded-full bg-[#FFD700]/15 border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </span>
            <span>Rahim Yar Khan, Pakistan</span>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full sm:w-auto flex items-center justify-end gap-4 sm:gap-6 sm:ml-auto">
          <div className="hidden sm:flex items-center gap-2.5 text-xs font-medium text-slate-100">
            <a href="/parent-portal" className="hover:text-[#FFD700] transition-colors">
              Parent Portal
            </a>
            <span className="text-[#FFD700]/60">|</span>
            <a href="/careers" className="hover:text-[#FFD700] transition-colors">
              Careers
            </a>
            <span className="text-[#FFD700]/60">|</span>
            <a href="/alumni" className="hover:text-[#FFD700] transition-colors">
              Alumni
            </a>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((item, idx) => {
              const IconComp = item.icon;

              return (
                <motion.a
                  key={idx}
                  href={item.href}
                  aria-label={item.label}
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: '#FFD700',
                    color: '#041E42',
                  }}
                  whileTap={{ scale: 0.92 }}
                  className="w-7 h-7 rounded-full bg-white text-[#041E42] flex items-center justify-center shadow-sm transition-colors"
                >
                  <IconComp className="w-3 h-3" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopNavbar;