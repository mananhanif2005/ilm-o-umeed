import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
} from 'lucide-react';
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa';
import crestLogo from '../../assets/images/ilm-o-umeed-crest.png';

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Campus', href: '#campus' },
  { label: 'Academics', href: '#academics' },
];

const ACADEMICS_LINKS = [
  { label: 'Pre-Primary', href: '#academics' },
  { label: 'Primary', href: '#academics' },
  { label: 'Middle School', href: '#academics' },
  { label: 'High School', href: '#academics' },
];

const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', href: '#facebook', Icon: FaFacebookF },
  { id: 'youtube', label: 'YouTube', href: '#youtube', Icon: FaYoutube },
  { id: 'instagram', label: 'Instagram', href: '#instagram', Icon: FaInstagram },
  { id: 'linkedin', label: 'LinkedIn', href: '#linkedin', Icon: FaLinkedinIn },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function Footer3DIcon({ Icon, index = 0, size = 'sm' }) {
  const boxClass = size === 'md' ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-7 h-7';
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div style={{ perspective: 650 }} className="shrink-0">
      <motion.span
        animate={{
          y: [0, -2.5, 0],
          rotateY: [0, 14, 0, -14, 0],
        }}
        transition={{
          duration: 3.4 + index * 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.16,
          rotateX: 18,
          rotateY: 26,
          z: 18,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`${boxClass} rounded-full bg-gradient-to-br from-[#FFD700] via-[#f2c400] to-[#c99700] text-[#041E42] border border-white/60 shadow-[0_6px_14px_rgba(0,0,0,0.35)] flex items-center justify-center transition-colors`}
      >
        <Icon className={iconClass} style={{ transform: 'translateZ(10px)' }} />
      </motion.span>
    </div>
  );
}

export default function Footer({ logoImage = crestLogo }) {
  const footerRef = useRef(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative w-full pt-16 sm:pt-24 overflow-hidden font-sans text-white bg-gradient-to-b from-[#09326C] via-[#041E42] to-[#021229]"
    >
      {/* Top SVG Wave Layers (White -> Gold -> Navy) */}
      <motion.svg
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 w-full h-14 sm:h-24 z-20"
      >
        <path
          d="M0 44C260 112 580 124 930 66C1160 28 1320 12 1440 26V0H0V44Z"
          fill="#FFFFFF"
        />
        <path
          d="M0 68C290 138 610 148 960 88C1180 50 1325 36 1440 52V24C1320 10 1160 26 930 64C580 122 260 110 0 42V68Z"
          fill="#FFD700"
        />
        <path
          d="M0 94C310 156 640 162 990 106C1200 72 1335 58 1440 74V46C1325 30 1180 46 960 84C610 144 290 134 0 64V94Z"
          fill="#09326C"
        />
      </motion.svg>

      {/* Main Footer Columns */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start"
        >
          {/* Brand / Crest + Socials */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-3.5"
            >
              <img
                src={logoImage}
                alt="Ilm-o-Umeed crest"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)]"
              />
              <div className="leading-tight">
                <div className="text-xl sm:text-2xl font-black tracking-wide text-white">
                  ILM-O-UMEED
                </div>
                <div className="text-xs sm:text-sm font-extrabold tracking-widest text-[#FFD700]">
                  SCHOOL SYSTEM
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-wider text-slate-200">
                  LEARN • GROW • SUCCEED
                </div>
              </div>
            </motion.a>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ id, label, href, Icon }, idx) => (
                <motion.a
                  key={id}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full"
                >
                  <Footer3DIcon Icon={Icon} index={idx} size="md" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-2 lg:border-l lg:border-[#FFD700]/70 lg:pl-6"
          >
            <h3 className="text-base sm:text-lg font-bold text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="group inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#FFD700] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FFD700] transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Academics */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-2 lg:border-l lg:border-[#FFD700]/70 lg:pl-6"
          >
            <h3 className="text-base sm:text-lg font-bold text-white mb-3.5">
              Academics
            </h3>
            <ul className="space-y-2.5">
              {ACADEMICS_LINKS.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="group inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#FFD700] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FFD700] transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Us with 3D Animated Icons */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-2 lg:border-l lg:border-[#FFD700]/70 lg:pl-6"
          >
            <h3 className="text-base sm:text-lg font-bold text-white mb-3.5">
              Contact Us
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Footer3DIcon Icon={MapPin} index={0} />
                <span className="mt-0.5">IUP Road, Rahim Yar Khan, Punjab</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Footer3DIcon Icon={Phone} index={1} />
                <a
                  href="tel:+923000000000"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  +92 300 0000000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Footer3DIcon Icon={Mail} index={2} />
                <a
                  href="mailto:info@ilm-o-umeed.edu.pk"
                  className="hover:text-[#FFD700] transition-colors break-all"
                >
                  info@ilm-o-umeed.edu.pk
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter with 3D Animated Send Icon */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-3 lg:border-l lg:border-[#FFD700]/70 lg:pl-6"
          >
            <h3 className="text-base sm:text-lg font-bold text-white mb-2">
              Newsletter
            </h3>
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed mb-4">
              Stay updated with our latest news and events.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center rounded-full bg-white p-1 pl-4 shadow-lg focus-within:ring-2 focus-within:ring-[#FFD700] transition-all"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                className="w-full bg-transparent text-xs sm:text-sm text-[#041E42] placeholder:text-slate-400 focus:outline-none"
              />
              <motion.button
                type="submit"
                aria-label="Subscribe to newsletter"
                whileTap={{ scale: 0.94 }}
                className="rounded-full shrink-0 cursor-pointer"
              >
                <Footer3DIcon Icon={Send} index={3} size="md" />
              </motion.button>
            </form>

            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#FFD700]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed successfully!</span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {/* Gold Divider Line */}
        <div className="mt-8 pt-4 border-t border-[#FFD700]/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-200">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/80 text-[11px] font-bold">
              c
            </span>
            <span>2026 ILM-O-UMEED School System. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-3">
            <a href="#privacy" className="hover:text-[#FFD700] transition-colors">
              Privacy Policy
            </a>
            <span className="text-slate-400">|</span>
            <a href="#terms" className="hover:text-[#FFD700] transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Gold Wave SVG */}
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none w-full h-6 sm:h-10 block"
      >
        <path
          d="M0 32C420 84 980 78 1440 10V80H0V32Z"
          fill="#FFD700"
          fillOpacity="0.22"
        />
      </svg>
    </footer>
  );
}