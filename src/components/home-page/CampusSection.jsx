import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from 'framer-motion';
import {
  Building2,
  Wifi,
  Library,
  FlaskConical,
  Monitor,
  Trophy,
  GraduationCap,
} from 'lucide-react';
import campusBgImg from '../../assets/images/campus-bg.jpg';
import campusShowcaseImg from '../../assets/images/campus-showcase.jpg';

const FACILITIES = [
  {
    id: 'spacious-campus',
    title: 'Spacious Campus',
    description: 'A well-planned and spacious campus',
    Icon: Building2,
    accent: 'from-[#041E42] to-[#09326C]',
    iconColor: '#FFD700',
  },
  {
    id: 'wifi-campus',
    title: 'Wi-Fi Campus',
    description: 'High-speed internet for smart learning',
    Icon: Wifi,
    accent: 'from-[#FFD700] to-[#e6b800]',
    iconColor: '#041E42',
  },
  {
    id: 'modern-library',
    title: 'Modern Library',
    description: 'A rich collection of books & resources',
    Icon: Library,
    accent: 'from-[#09326C] to-[#041E42]',
    iconColor: '#FFD700',
  },
  {
    id: 'science-labs',
    title: 'Science Labs',
    description: 'Advanced labs for practical learning',
    Icon: FlaskConical,
    accent: 'from-[#FFD700] to-[#d9a700]',
    iconColor: '#041E42',
  },
  {
    id: 'computer-labs',
    title: 'Computer Labs',
    description: 'State-of-the-art computer labs',
    Icon: Monitor,
    accent: 'from-[#041E42] to-[#09326C]',
    iconColor: '#FFD700',
  },
  {
    id: 'sports-ground',
    title: 'Sports Ground',
    description: 'Play, learn and stay fit',
    Icon: Trophy,
    accent: 'from-[#FFD700] to-[#e6b800]',
    iconColor: '#041E42',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: index * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function Campus3DIcon({ Icon, accent, iconColor, index }) {
  return (
    <div style={{ perspective: 750 }} className="mx-auto mb-2.5 w-fit">
      <motion.div
        animate={{
          y: [0, -3.5, 0],
          rotateY: [0, 14, 0, -14, 0],
        }}
        transition={{
          duration: 3.6 + index * 0.22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.15,
          rotateX: 18,
          rotateY: 26,
          z: 22,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-[0_8px_18px_rgba(4,30,66,0.22)] border border-white/50`}
      >
        <Icon
          className="w-5 h-5"
          style={{ color: iconColor, transform: 'translateZ(12px)' }}
        />
      </motion.div>
    </div>
  );
}

export default function CampusSection({
  bgImage = campusBgImg,
  showcaseImage = campusShowcaseImg,
}) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['-2%', '4%']);

  return (
    <section
      ref={sectionRef}
      id="campus"
      className="relative w-full min-h-[580px] lg:h-[620px] lg:min-h-[620px] overflow-hidden flex items-center font-sans scroll-mt-32"
    >
      {/* 1. Full Background Image */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={bgImage}
          alt="Ilm-o-Umeed campus background"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Soft Left Readability Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/35 to-white/5"
      />

      {/* 2. Right Side Compact Curved Showcase Image + Exact Layered SVG Frame */}
      <motion.div
        initial={{ opacity: 0, x: 42, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex items-center justify-end pointer-events-none absolute top-10 bottom-10 right-0 w-[34%] xl:w-[35%] z-[8]"
      >
        <svg
          viewBox="0 0 540 540"
          className="w-full h-full overflow-visible drop-shadow-[0_20px_44px_rgba(4,30,66,0.22)]"
          role="img"
          aria-label="Ilm-o-Umeed modern campus building"
        >
          <defs>
            <clipPath id="campusShowcaseClip">
              <path d="M 185 38 C 300 44, 420 26, 540 16 L 540 524 C 425 514, 305 504, 180 512 C 92 518, 42 474, 36 392 C 30 302, 46 210, 82 124 C 106 66, 140 36, 185 38 Z" />
            </clipPath>
          </defs>

          {/* Back Navy Ribbon */}
          <path
            d="M 152 -24 C 288 -12, 420 -34, 540 -48 L 540 124 C 430 92, 286 72, 176 86 Z"
            fill="#041E42"
          />
          <path
            d="M 136 532 C 268 524, 412 536, 540 562 L 540 472 C 422 482, 294 494, 170 498 Z"
            fill="#041E42"
          />

          {/* Mid Metallic Gold Ribbon */}
          <path
            d="M 168 4 C 296 14, 424 -6, 540 -18 L 540 94 C 424 62, 284 44, 174 62 Z"
            fill="#FFD700"
          />
          <path
            d="M 152 518 C 280 512, 418 524, 540 544 L 540 498 C 420 506, 292 512, 174 514 Z"
            fill="#FFD700"
          />

          {/* White Outer Rim */}
          <path
            d="M 182 31 C 299 37, 420 19, 540 9 L 540 531 C 425 521, 305 511, 178 519 C 85 525, 34 479, 28 394 C 22 300, 38 206, 75 119 C 100 59, 135 29, 182 31 Z"
            fill="#FFFFFF"
          />

          {/* Clipped Campus Showcase Image */}
          <g clipPath="url(#campusShowcaseClip)">
            <image
              href={showcaseImage}
              x="0"
              y="0"
              width="540"
              height="540"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>

          {/* Crisp Gold Inner Stroke */}
          <path
            d="M 185 38 C 300 44, 420 26, 540 16 L 540 524 C 425 514, 305 504, 180 512 C 92 518, 42 474, 36 392 C 30 302, 46 210, 82 124 C 106 66, 140 36, 185 38 Z"
            fill="none"
            stroke="#FFD700"
            strokeWidth="6"
          />
        </svg>
      </motion.div>

      {/* Bottom Navy & Gold Wave SVG Only */}
      <motion.svg
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 inset-x-0 w-full h-14 sm:h-20 z-10"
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
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-12 relative z-20">
        <div className="max-w-3xl text-left">
          {/* Eyebrow Pill with Lines */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-2"
          >
            <span className="h-[1.5px] w-10 bg-[#FFD700]" />
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 shadow-sm text-xs font-bold text-[#041E42]">
              <GraduationCap className="w-4 h-4 text-[#09326C]" />
              Our Campus
            </span>
            <span className="h-[1.5px] w-10 bg-[#FFD700]" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#041E42] leading-[1.08] tracking-tight"
          >
            Our Modern{' '}
            <span className="text-[#e6b800] drop-shadow-[0_1px_0_rgba(4,30,66,0.18)]">
              Campus
            </span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-2 text-sm sm:text-base font-medium text-[#041E42]/90 leading-relaxed max-w-xl"
          >
            A safe, clean and inspiring campus designed to provide the best
            learning environment for every student.
          </motion.p>

          {/* 6 Facility Cards with Framer Motion Gap Expansion */}
          <motion.div
            ref={gridRef}
            initial={{ gap: '8px' }}
            animate={gridInView ? { gap: '14px' } : { gap: '8px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          >
            {FACILITIES.map((item, idx) => (
              <motion.article
                key={item.id}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                animate={gridInView ? 'visible' : 'hidden'}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  borderColor: 'rgba(255, 215, 0, 0.9)',
                  boxShadow: '0 18px 36px rgba(4, 30, 66, 0.15)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200/85 shadow-[0_8px_24px_rgba(4,30,66,0.08)] p-4 text-center transition-colors duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-700 ease-out"
                />

                <Campus3DIcon
                  Icon={item.Icon}
                  accent={item.accent}
                  iconColor={item.iconColor}
                  index={idx}
                />

                <h3 className="text-sm sm:text-[15px] font-bold text-[#041E42] group-hover:text-[#09326C] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-0.5 text-xs font-medium text-slate-600 leading-snug">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}