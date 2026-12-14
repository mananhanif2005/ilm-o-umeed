import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from 'framer-motion';
import {
  FileEdit,
  Coins,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import admissionsBgImg from '../../assets/images/admissions-bg.jpg';

const ADMISSION_ITEMS = [
  {
    id: 'apply',
    title: 'How to Apply',
    subtitle: 'Step-by-step guide to apply',
    href: '/admissions/apply',
    Icon: FileEdit,
  },
  {
    id: 'fees',
    title: 'Fee Structure',
    subtitle: 'Transparent & easy fee details',
    href: '/admissions/fees',
    Icon: Coins,
  },
  {
    id: 'scholarships',
    title: 'Scholarships',
    subtitle: 'Support for deserving students',
    href: '/admissions/scholarships',
    Icon: GraduationCap,
  },
];

function Card3DIcon({ Icon, index }) {
  return (
    <div style={{ perspective: 700 }} className="shrink-0">
      <motion.div
        animate={{
          y: [0, -2.5, 0],
          rotateY: [0, 12, 0, -12, 0],
        }}
        transition={{
          duration: 3.6 + index * 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.1,
          rotateX: 16,
          rotateY: 24,
          z: 20,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-[#041E42] via-[#09326C] to-[#041E42] border border-[#FFD700]/45 shadow-[0_8px_18px_rgba(4,30,66,0.24)] flex items-center justify-center group-hover:border-[#FFD700] transition-colors"
      >
        <Icon
          className="w-5 h-5 text-[#FFD700]"
          style={{ transform: 'translateZ(10px)' }}
        />
      </motion.div>
    </div>
  );
}

export default function AdmissionsSection({ bgImage = admissionsBgImg }) {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['-2%', '4%']);

  return (
    <section
      ref={sectionRef}
      id="admissions"
      className="relative w-full min-h-[600px] lg:min-h-[680px] overflow-hidden flex items-center font-sans scroll-mt-32"
    >
      {/* Single Background Image */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={bgImage}
          alt="Ilm-o-Umeed admissions campus and students"
          className="w-full h-full object-cover object:left  lg:object-[76%_bottom]"
        />
      </motion.div>

      {/* Soft Left Readability Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white/75 via-white/20 to-transparent"
      />

      {/* Bottom Navy & Gold Wave Accent */}
      <motion.svg
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 inset-x-0 w-full h-16 sm:h-24 z-10"
      >
        <path
          d="M0 95C360 155 860 135 1440 24V160H0V95Z"
          fill="#FFD700"
        />
        <path
          d="M0 120C420 170 940 145 1440 62V160H0V120Z"
          fill="#041E42"
        />
      </motion.svg>

      {/* Main Content */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 relative z-20">
        <div className="w-full max-w-xl text-left">
          {/* Gold Pill Badge */}
          <div className="inline-block mb-4">
            <motion.span
              whileHover={{ scale: 1.04, y: -1 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FFD700] text-[#041E42] text-xs sm:text-sm font-semibold tracking-widest uppercase shadow-sm"
            >
              ADMISSIONS
            </motion.span>
          </div>

          {/* Clean Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#041E42] leading-[1.08] tracking-tight"
          >
            Your Path to a{' '}
            <span className="block sm:inline">
              <span className="text-[#e6b800] drop-shadow-[0_1px_0_rgba(4,30,66,0.18)]">
                Brighter
              </span>{' '}
              <span className="text-[#041E42]">Future</span>
            </span>
          </motion.h2>

          {/* Paragraph Text */}
          <motion.p
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-4 text-sm sm:text-base lg:text-[18px] font-medium text-[#041E42] leading-relaxed max-w-lg"
          >
            Explore everything you need to know about admissions at{' '}
            <span className="font-bold text-[#041E42]">ILM-O-UMEED.</span>
          </motion.p>

          {/* 3 Contained Pill Action Cards with Framer Motion Gap Expansion */}
          <motion.div
            ref={listRef}
            initial={{ gap: '8px' }}
            animate={listInView ? { gap: '14px' } : { gap: '8px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col w-full max-w-lg"
          >
            {ADMISSION_ITEMS.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.href}
                whileHover={{
                  x: 5,
                  borderColor: 'rgba(255, 215, 0, 0.9)',
                  boxShadow: '0 14px 30px rgba(4, 30, 66, 0.14)',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group relative overflow-hidden rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-[0_8px_22px_rgba(4,30,66,0.08)] p-1.5 pr-3.5 flex items-center justify-between gap-3 transition-colors duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[420%] transition-all duration-700 ease-out"
                />

                <div className="flex items-center gap-3.5 min-w-0">
                  <Card3DIcon Icon={item.Icon} index={idx} />

                  <div className="leading-tight min-w-0">
                    <div className="text-base sm:text-lg font-bold text-[#041E42] group-hover:text-[#09326C] transition-colors truncate">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-[13px] font-medium text-slate-600 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>

                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFD700] text-[#041E42] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#041E42] group-hover:text-[#FFD700] transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}