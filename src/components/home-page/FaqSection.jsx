import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import { HelpCircle, ChevronDown, GraduationCap } from 'lucide-react';
import faqBgImg from '../../assets/images/campus-bg.jpg';

const FAQS = [
  {
    id: 'admissions',
    question: 'How can I apply for admissions at Ilm-o-Umeed?',
    answer:
      'You can submit an inquiry through the Admissions or Contact Us section, or visit the campus office with your child’s previous academic record and birth certificate/B-Form.',
  },
  {
    id: 'classes',
    question: 'Which academic wings and grade levels are offered?',
    answer:
      'We offer Pre-Primary, Primary, Middle School, and High School programs with a balance of strong conceptual learning, digital literacy, and character building.',
  },
  {
    id: 'facilities',
    question: 'What campus facilities are available for students?',
    answer:
      'Our campus includes spacious classrooms, high-speed Wi-Fi, a modern library, science and computer labs, and a dedicated sports ground.',
  },
  {
    id: 'fees',
    question: 'Are fee concessions or sibling discounts available?',
    answer:
      'Yes, merit-based scholarships and sibling concessions are available subject to policy verification. Please contact the accounts desk for current term details.',
  },
  {
    id: 'safety',
    question: 'How does the school ensure student safety and communication?',
    answer:
      'Campus entry is monitored with supervised dismissal routines, and parents receive regular academic updates, notices, and direct support from teachers.',
  },
];

function Faq3DIcon() {
  return (
    <div style={{ perspective: 700 }} className="shrink-0">
      <motion.div
        animate={{ y: [0, -3, 0], rotateY: [0, 14, 0, -14, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.14, rotateX: 16, rotateY: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#041E42] to-[#09326C] text-[#FFD700] border border-[#FFD700]/60 shadow-[0_10px_22px_rgba(4,30,66,0.35)] flex items-center justify-center"
      >
        <HelpCircle
          className="w-5 h-5"
          style={{ transform: 'translateZ(10px)' }}
        />
      </motion.div>
    </div>
  );
}

export default function FaqSection({ bgImage = faqBgImg }) {
  const [openId, setOpenId] = useState(FAQS[0].id);
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.09]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['-2%', '4%']);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden font-sans text-white"
    >
      {/* 1. Background Image with Subtle Scroll Parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 -z-20 pointer-events-none"
      >
        <img
          src={bgImage}
          alt="Ilm-o-Umeed library background"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* 2. Navy + Gold Overlay over Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#041E42]/92 via-[#09326C]/88 to-[#041E42]/94"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#FFD700]/15 blur-3xl -z-10"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-3"
          >
            <span className="h-[1.5px] w-9 bg-[#FFD700]" />
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#041E42]/80 border border-[#FFD700]/60 shadow-sm text-xs sm:text-sm font-semibold text-[#FFD700]">
              <GraduationCap className="w-4 h-4 text-[#FFD700]" />
              FAQs
            </span>
            <span className="h-[1.5px] w-9 bg-[#FFD700]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-tight"
          >
            Frequently Asked <span className="text-[#FFD700]">Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-2.5 text-sm sm:text-base text-slate-200 font-medium max-w-xl mx-auto"
          >
            Quick answers for parents and students about admissions, academics,
            and campus life.
          </motion.p>
        </div>

        {/* Accordion List with Framer Motion Gap Expansion */}
        <motion.div
          ref={listRef}
          initial={{ gap: '6px' }}
          animate={listInView ? { gap: '14px' } : { gap: '6px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -2,
                  borderColor: 'rgba(255, 215, 0, 0.95)',
                }}
                className={`group relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#041E42]/92 border-[#FFD700] text-white shadow-[0_18px_40px_rgba(0,0,0,0.32)]'
                    : 'bg-white/95 border-white/40 text-[#041E42] shadow-[0_10px_28px_rgba(0,0,0,0.2)] hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {idx === 0 ? (
                      <Faq3DIcon />
                    ) : (
                      <span
                        className={`w-8 h-8 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#FFD700] text-[#041E42]'
                            : 'bg-[#041E42]/10 text-[#041E42] group-hover:bg-[#FFD700]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    )}
                    <span className="text-sm sm:text-base lg:text-[17px] font-bold leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isOpen
                        ? 'bg-[#FFD700] text-[#041E42]'
                        : 'bg-slate-100 text-[#041E42] group-hover:bg-[#FFD700]/30'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm lg:text-[15px] text-slate-100/95 leading-relaxed border-t border-[#FFD700]/25">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}