import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, ShieldCheck } from 'lucide-react';

const FEATURES = [
  {
    id: 'education',
    title: 'Quality Education',
    subtitle: 'World-class learning standards',
    Icon: BookOpen,
  },
  {
    id: 'teachers',
    title: 'Expert Teachers',
    subtitle: 'Experienced & caring staff',
    Icon: Users,
  },
  {
    id: 'development',
    title: 'Holistic Development',
    subtitle: 'Academic, moral & social growth',
    Icon: Trophy,
  },
  {
    id: 'environment',
    title: 'Safe Environment',
    subtitle: 'A secure place to learn',
    Icon: ShieldCheck,
  },
];

const barVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Feature3DIcon({ Icon, index }) {
  return (
    <div style={{ perspective: 800 }} className="mx-auto mb-3.5 w-fit">
      <motion.div
        animate={{
          y: [0, -5, 0],
          rotateY: [0, 14, 0, -14, 0],
        }}
        transition={{
          duration: 3.6 + index * 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.16,
          rotateX: 18,
          rotateY: 26,
          z: 24,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#041E42] via-[#09326C] to-[#041E42] flex items-center justify-center shadow-[0_10px_22px_rgba(4,30,66,0.24)] border border-[#FFD700]/45 group-hover/item:border-[#FFD700] transition-colors"
      >
        {/* Subtle Gold 3D Rim Glow */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/10 to-[#FFD700]/25 pointer-events-none"
        />
        <Icon
          className="w-6 h-6 text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          style={{ transform: 'translateZ(12px)' }}
        />
      </motion.div>
    </div>
  );
}

export default function FeatureHighlights() {
  return (
    <section
      aria-label="Core Highlights"
      className="relative z-30 -mt-12 sm:-mt-16 px-4 sm:px-8 font-sans"
    >
      {/* Width Hero se kam (max-w-5xl) taake center mein floating card lage */}
      <motion.div
        variants={barVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        whileHover={{
          y: -4,
          boxShadow: '0 24px 54px rgba(4, 30, 66, 0.14)',
        }}
        className="max-w-7xl mx-auto rounded-[28px] bg-white border border-slate-200/80 shadow-[0_18px_45px_rgba(4,30,66,0.10)] px-4 sm:px-8 py-6 sm:py-8 transition-shadow duration-300"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/80">
          {FEATURES.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="group/item px-4 py-4 sm:py-2 flex flex-col items-center text-center rounded-2xl hover:bg-slate-50/80 transition-colors cursor-default"
            >
              <Feature3DIcon Icon={item.Icon} index={idx} />

              <h3 className="text-[15px] sm:text-base font-extrabold text-[#041E42] group-hover/item:text-[#09326C] transition-colors">
                {item.title}
              </h3>

              <p className="mt-1 text-xs sm:text-[13px] text-slate-500 font-medium leading-snug max-w-[190px]">
                {item.subtitle}
              </p>

              {/* Bottom Gold Hover Indicator */}
              <span className="mt-3 h-1 w-0 group-hover/item:w-10 rounded-full bg-[#FFD700] transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}