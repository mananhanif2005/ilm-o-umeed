import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Baby,
  BookOpen,
  FlaskConical,
  GraduationCap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import prePrimaryImg from '../../assets/images/academics-pre-primary.jpg';
import primaryImg from '../../assets/images/academics-primary.jpg';
import middleImg from '../../assets/images/academics-middle.jpg';
import highSchoolImg from '../../assets/images/academics-high-school.jpg';

const PROGRAMS = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary',
    tagline: 'Play, Learn, Grow.',
    description: 'Nurturing curiosity and creativity in a caring environment.',
    href: '/academics/pre-primary',
    image: prePrimaryImg,
    alt: 'Pre-Primary child playing and learning at Ilm-o-Umeed',
    Icon: Baby,
  },
  {
    id: 'primary',
    title: 'Primary School',
    tagline: 'Build Stronger, Discover More.',
    description: 'Strong fundamentals for a bright future.',
    href: '/academics/primary',
    image: primaryImg,
    alt: 'Primary School student writing in classroom',
    Icon: BookOpen,
  },
  {
    id: 'middle',
    title: 'Middle School',
    tagline: 'Learn, Engage, Excel.',
    description: 'Encouraging critical thinking and real-world learning.',
    href: '/academics/middle',
    image: middleImg,
    alt: 'Middle School students conducting science lab experiment',
    Icon: FlaskConical,
  },
  {
    id: 'high-school',
    title: 'High School',
    tagline: 'Focus, Achieve, Lead.',
    description: 'Preparing students for board exams and beyond.',
    href: '/academics/high-school',
    image: highSchoolImg,
    alt: 'High School students studying together in library',
    Icon: GraduationCap,
  },
];

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 34, scale: 0.97 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function AcademicsSection() {
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.25 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(PROGRAMS.length > 1);

  const syncScrollState = () => {
    const el = gridRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 8);

    const cards = Array.from(el.querySelectorAll('[data-program-card]'));
    if (!cards.length) return;

    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    });
    setActiveIndex(closestIdx);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, []);

  const scrollByCard = (direction) => {
    const el = gridRef.current;
    if (!el) return;

    const targetIndex = Math.min(
      PROGRAMS.length - 1,
      Math.max(0, activeIndex + direction)
    );
    const targetCard = el.querySelectorAll('[data-program-card]')[targetIndex];

    if (targetCard) {
      el.scrollTo({
        left: targetCard.offsetLeft - 16,
        behavior: 'smooth',
      });
    } else {
      el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="academics"
      className="w-full bg-white py-16 sm:py-20 lg:py-14 overflow-hidden font-sans scroll-mt-32"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-8 sm:w-12 bg-[#FFD700]" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#c89600]">
              OUR ACADEMIC PROGRAMS
            </span>
            <span className="h-[1.5px] w-8 sm:w-12 bg-[#FFD700]" />
          </div>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#041E42] tracking-tight leading-[1.12]">
            Programs Designed for Every Stage
          </h2>
        </motion.div>

        {/* Mobile: 1 Card at a time horizontal scroll | Desktop: 4-col grid with gap expansion */}
        <div className="mt-14 sm:pt-6">
          <motion.div
            ref={gridRef}
            onScroll={syncScrollState}
            initial={{ gap: '10px' }}
            animate={gridInView ? { gap: '28px' } : { gap: '10px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pt-6 pl-3 pb-3 pr-3 sm:pt-0 sm:pl-0 sm:pr-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROGRAMS.map((program, idx) => {
              const IconComp = program.Icon;

              return (
                <motion.article
                  key={program.id}
                  id={`program-${program.id}`}
                  data-program-card
                  className="group relative shrink-0 w-[calc(100vw-2.75rem)] snap-center sm:w-auto sm:shrink rounded-3xl bg-[#F4F7FB] border border-slate-200/80 shadow-[0_12px_32px_rgba(4,30,66,0.07)] flex flex-col text-left transition-colors duration-300 scroll-mt-32"
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                  whileHover={{
                    y: -8,
                    borderColor: 'rgba(255, 215, 0, 0.85)',
                    boxShadow: '0 24px 48px rgba(4, 30, 66, 0.14)',
                  }}
                  transition={{ type: 'spring', stiffness: 290, damping: 24 }}
                >
                  {/* Floating Top-Left Circular Navy Badge Icon */}
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: -6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="absolute -top-5 -left-3 z-30 w-14 h-14 rounded-full bg-gradient-to-br from-[#041E42] to-[#09326C] border-4 border-white shadow-[0_8px_20px_rgba(4,30,66,0.28)] flex items-center justify-center group-hover:border-[#FFD700] transition-colors duration-300"
                  >
                    <IconComp className="w-6 h-6 text-white group-hover:text-[#FFD700] transition-colors duration-300" />
                  </motion.div>

                  {/* Top Image */}
                  <div className="relative rounded-t-3xl overflow-hidden aspect-[4/3] bg-slate-200">
                    <img
                      src={program.image}
                      alt={program.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Gold Sheen Sweep on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-700 ease-out"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#041E42] group-hover:text-[#09326C] transition-colors">
                        {program.title}
                      </h3>

                      <p className="mt-2 text-sm font-semibold text-[#041E42]/90">
                        {program.tagline}
                      </p>

                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    {/* READ MORE Link */}
                    <motion.a
                      href={program.href}
                      whileTap={{ scale: 0.96 }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold tracking-wide uppercase text-[#041E42] group-hover:text-[#09326C] transition-colors"
                    >
                      <span>READ MORE</span>
                      <ArrowRight className="w-4 h-4 text-[#041E42] group-hover:text-[#c89600] transition-transform duration-200 group-hover:translate-x-1.5" />
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Mobile Left / Right Controls + Dots */}
          <div className="mt-6 flex sm:hidden items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                aria-label="Previous program"
                disabled={!canPrev}
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollByCard(-1)}
                className="w-10 h-10 rounded-full bg-[#041E42] text-[#FFD700] border border-[#FFD700]/40 flex items-center justify-center shadow-sm disabled:opacity-35 disabled:pointer-events-none transition-opacity"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <motion.button
                type="button"
                aria-label="Next program"
                disabled={!canNext}
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollByCard(1)}
                className="w-10 h-10 rounded-full bg-[#041E42] text-[#FFD700] border border-[#FFD700]/40 flex items-center justify-center shadow-sm disabled:opacity-35 disabled:pointer-events-none transition-opacity"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {PROGRAMS.map((p, i) => (
                <span
                  key={p.id}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-[#FFD700]' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}