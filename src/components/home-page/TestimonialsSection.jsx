import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, GraduationCap } from 'lucide-react';

const BASE_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ayesha Tariq',
    role: 'Parent • Primary Wing',
    quote:
      'Teachers give personal attention to every child. My son’s confidence and English speaking improved remarkably.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Dr. Kamran Siddiqui',
    role: 'Parent • High School',
    quote:
      'Disciplined environment, modern labs, and strong moral values. Truly one of the best school systems around.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Hina Mahmood',
    role: 'Parent • Pre-Primary',
    quote:
      'Safe campus and caring staff. Every morning my daughter looks forward to going to school.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Usman Farooq',
    role: 'Alumni • Class of 2025',
    quote:
      'Concept-based teaching and supportive mentors helped me build a strong foundation for university.',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Sadia Noor',
    role: 'Parent • Middle School',
    quote:
      'Transparent communication, regular updates, and balanced academics with sports and activities.',
    rating: 5,
  },
];

// Har line mein 5 cards (unique IDs ke saath rotate kiye gaye hain)
const COLUMNS = [
  {
    id: 'col-1',
    direction: 'down', // Top -> Bottom
    duration: 28,
    items: BASE_TESTIMONIALS.map((item, i) => ({ ...item, key: `c1-${i}` })),
  },
  {
    id: 'col-2',
    direction: 'up', // Bottom -> Top (Center line)
    duration: 30,
    items: [
      BASE_TESTIMONIALS[2],
      BASE_TESTIMONIALS[4],
      BASE_TESTIMONIALS[0],
      BASE_TESTIMONIALS[3],
      BASE_TESTIMONIALS[1],
    ].map((item, i) => ({ ...item, key: `c2-${i}` })),
  },
  {
    id: 'col-3',
    direction: 'down', // Top -> Bottom
    duration: 26,
    items: [
      BASE_TESTIMONIALS[1],
      BASE_TESTIMONIALS[3],
      BASE_TESTIMONIALS[4],
      BASE_TESTIMONIALS[0],
      BASE_TESTIMONIALS[2],
    ].map((item, i) => ({ ...item, key: `c3-${i}` })),
  },
];

// Mobile horizontal X-axis loop (all 15 cards ka seamless mix)
const MOBILE_CARDS = [
  ...COLUMNS[0].items,
  ...COLUMNS[1].items,
  ...COLUMNS[2].items,
];

function TestimonialCard({ item }) {
  return (
    <motion.article
      whileHover={{
        y: -5,
        scale: 1.015,
        borderColor: 'rgba(255, 215, 0, 0.95)',
        boxShadow: '0 18px 38px rgba(4, 30, 66, 0.16)',
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_24px_rgba(4,30,66,0.08)] p-5 shrink-0 w-[290px] sm:w-[320px] lg:w-full transition-colors duration-300"
    >
      {/* Subtle Gold Hover Sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#FFD700]/25 to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-700 ease-out"
      />

      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1 text-[#FFD700]">
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={idx} className="w-3.5 h-3.5 fill-[#FFD700]" />
          ))}
        </div>
        <span className="w-8 h-8 rounded-full bg-[#041E42] text-[#FFD700] flex items-center justify-center shrink-0">
          <Quote className="w-4 h-4" />
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
        “{item.quote}”
      </p>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#041E42] to-[#09326C] text-[#FFD700] font-extrabold text-xs flex items-center justify-center shrink-0 border border-[#FFD700]/50">
          {item.name
            .split(' ')
            .map((n) => n[0])
            .slice(0, 2)
            .join('')}
        </div>
        <div className="leading-tight min-w-0">
          <div className="text-sm font-bold text-[#041E42] truncate">
            {item.name}
          </div>
          <div className="text-[11px] font-medium text-slate-500 truncate">
            {item.role}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function TestimonialsSection() {
  const [pausedCol, setPausedCol] = useState(null);
  const [mobilePaused, setMobilePaused] = useState(false);

  return (
    <section
      id="testimonials"
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden font-sans"
    >
   

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-3"
          >
            <span className="h-[1.5px] w-9 bg-[#FFD700]" />
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs sm:text-sm font-bold text-[#041E42]">
              <GraduationCap className="w-4 h-4 text-[#09326C]" />
              Testimonials
            </span>
            <span className="h-[1.5px] w-9 bg-[#FFD700]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#041E42] tracking-tight leading-tight"
          >
            What Parents &amp; Students{' '}
            <span className="text-[#e6b800]">Say</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium"
          >
            Real stories from families who trust Ilm-o-Umeed School System.
          </motion.p>
        </div>

        {/* MOBILE VIEW (< lg): Horizontal Left -> Right (X-Axis) Auto Loop */}
        <div
          className="lg:hidden relative overflow-hidden py-2"
          onMouseEnter={() => setMobilePaused(true)}
          onMouseLeave={() => setMobilePaused(false)}
          onTouchStart={() => setMobilePaused(true)}
          onTouchEnd={() => setMobilePaused(false)}
        >
          {/* Left / Right Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-50 to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-50 to-transparent z-20"
          />

          <motion.div
            className="flex gap-4 w-max"
            animate={mobilePaused ? undefined : { x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              repeatType: 'loop',
              duration: 42,
              ease: 'linear',
            }}
          >
            {[...MOBILE_CARDS, ...MOBILE_CARDS].map((item, idx) => (
              <TestimonialCard key={`m-${item.key}-${idx}`} item={item} />
            ))}
          </motion.div>
        </div>

        {/* DESKTOP VIEW (lg+): 3 Lines (5 cards each), Col 1 & 3 Top->Bottom, Col 2 Bottom->Top */}
        <div className="hidden lg:grid grid-cols-3 gap-6 h-[620px] relative overflow-hidden">
          {/* Top / Bottom Soft Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-50 via-slate-50/80 to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent z-20"
          />

          {COLUMNS.map((col) => {
            const isPaused = pausedCol === col.id;
            const yKeyframes =
              col.direction === 'down' ? ['-50%', '0%'] : ['0%', '-50%'];

            return (
              <div
                key={col.id}
                className="relative h-full overflow-hidden"
                onMouseEnter={() => setPausedCol(col.id)}
                onMouseLeave={() => setPausedCol(null)}
              >
                <motion.div
                  className="flex flex-col gap-5"
                  animate={isPaused ? undefined : { y: yKeyframes }}
                  transition={{
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: col.duration,
                    ease: 'linear',
                  }}
                >
                  {[...col.items, ...col.items].map((item, idx) => (
                    <TestimonialCard key={`${col.id}-${item.key}-${idx}`} item={item} />
                  ))}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}