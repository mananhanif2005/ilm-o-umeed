import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Award,
  Users,
  GraduationCap,
  UserCheck,
  Trophy,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import groupCampusImg from '../../assets/images/about-group.jpg';

const STATS = [
  {
    id: 'years',
    value: 20,
    suffix: '+',
    label: 'Years of Excellence',
    Icon: Award,
    accent: 'from-[#FFD700] to-[#f4b400]',
    iconColor: '#041E42',
  },
  {
    id: 'faculty',
    value: 150,
    suffix: '+',
    label: 'Dedicated Faculty',
    Icon: Users,
    accent: 'from-[#09326C] to-[#041E42]',
    iconColor: '#FFD700',
  },
  {
    id: 'students',
    value: 2500,
    suffix: '+',
    label: 'Happy Students',
    Icon: GraduationCap,
    accent: 'from-[#FFD700] to-[#e6b800]',
    iconColor: '#041E42',
  },
  {
    id: 'ratio',
    value: 25,
    suffix: ':1',
    label: 'Student Teacher Ratio',
    Icon: UserCheck,
    accent: 'from-[#041E42] to-[#09326C]',
    iconColor: '#FFD700',
  },
  {
    id: 'activities',
    value: 15,
    suffix: '+',
    label: 'Sports & Co-curricular Activities',
    Icon: Trophy,
    accent: 'from-[#09326C] to-[#134a96]',
    iconColor: '#FFD700',
  },
  {
    id: 'safety',
    value: 100,
    suffix: '%',
    label: 'Safe & Secure Campus',
    Icon: ShieldCheck,
    accent: 'from-[#FFD700] to-[#d9a700]',
    iconColor: '#041E42',
  },
];

function AnimatedCounter({ target, suffix = '', start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let frameId;
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

function Stat3DAnimatedIcon({ Icon, accent, iconColor, index }) {
  return (
    <div style={{ perspective: 700 }} className="shrink-0">
      <motion.div
        animate={{
          y: [0, -4, 0],
          rotateY: [0, 14, 0, -14, 0],
        }}
        transition={{
          duration: 3.4 + index * 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.14,
          rotateX: 16,
          rotateY: 24,
          z: 20,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-[0_8px_18px_rgba(4,30,66,0.22)] border border-white/40`}
      >
        <Icon
          className="w-5 h-5"
          style={{ color: iconColor, transform: 'translateZ(10px)' }}
        />
      </motion.div>
    </div>
  );
}

export default function AboutSection({ image = groupCampusImg }) {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });

  return (
    <section
      id="about"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden font-sans scroll-mt-32"
    >
      <motion.div
        initial={{ gap: '8px' }}
        whileInView={{ gap: '48px' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center"
      >
        {/* Left Side: Background-less Group Photo with Framer Motion Gap / Breathing Animation */}
        <motion.div
          initial={{ opacity: 0, x: -36, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <motion.img
            src={image}
            alt="Ilm-o-Umeed students and teachers group photo"
            animate={{
              y: [0, -8, 0],
              scale: [1, 1.015, 1],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{
              scale: 1.03,
              y: -10,
            }}
            className="w-full h-auto max-h-[580px] object-contain select-none bg-transparent"
          />
        </motion.div>

        {/* Right Side: Content + Counters Card */}
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-left"
        >
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#FFD700] drop-shadow-[0_1px_0_rgba(4,30,66,0.2)]">
            WELCOME TO ILM-O-UMEED
          </span>

          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#041E42] leading-[1.12] tracking-tight">
            A Place Where Every Child Can Shine
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            At Ilm-o-Umeed School System, we nurture young minds through academic
            excellence, character development, and holistic learning. We empower
            students to grow with confidence, curiosity, and compassion,
            preparing them for success in life and beyond.
          </p>

          {/* CTA Pill Button */}
          <div className="mt-6">
            <motion.a
              href="/about"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border-2 border-[#FFD700] bg-[#FFD700]/15 text-[#041E42] font-bold text-sm hover:bg-[#FFD700] transition-colors shadow-sm"
            >
              <span>KNOW MORE ABOUT US</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </div>

          {/* Counters Card (No top border bar + Framer Motion Hover) */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{
              y: -6,
              scale: 1.01,
              borderColor: 'rgba(255, 215, 0, 0.7)',
              boxShadow: '0 22px 48px rgba(4, 30, 66, 0.14)',
            }}
            className="group/card relative mt-8 rounded-3xl bg-white border border-slate-200/80 shadow-[0_14px_38px_rgba(4,30,66,0.08)] overflow-hidden transition-colors duration-300"
          >
            {/* Subtle Gold Sheen Sweep on Hover */}
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%', opacity: 0 }}
              whileHover={{ x: '220%', opacity: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFD700]/60 to-transparent skew-x-[-18deg]"
            />

            <motion.div
              initial={{ gap: '12px' }}
              animate={statsInView ? { gap: '24px' } : { gap: '12px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-3"
            >
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex items-start gap-3.5 text-left rounded-2xl p-2 hover:bg-slate-50/90 transition-colors"
                >
                  <Stat3DAnimatedIcon
                    Icon={stat.Icon}
                    accent={stat.accent}
                    iconColor={stat.iconColor}
                    index={idx}
                  />

                  <div className="leading-tight">
                    <div className="text-2xl sm:text-[26px] font-extrabold text-[#041E42]">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        start={statsInView}
                      />
                    </div>
                    <div className="mt-1 text-xs sm:text-[13px] font-medium text-slate-600">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}