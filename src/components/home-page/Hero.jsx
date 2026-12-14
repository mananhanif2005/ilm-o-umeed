import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import { ArrowRight, Play, X } from 'lucide-react';
import heroCampusImg from '../../assets/images/hero-campus.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ heroImage = heroCampusImg }) {
  const sectionRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate min-h-[600px] lg:min-h-screen w-full overflow-hidden py-14 flex items-center font-sans scroll-mt-32"
    >
      {/* Single Background Image with Scroll Parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={heroImage}
          alt="Ilm-o-Umeed Campus and Student"
          className="w-full h-full object-cover object-left lg:object-top-left"
        />
      </motion.div>

      {/* Readability Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/20 to-transparent"
      />


      {/* Main Content */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 pt-32 pb-16 relative z-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-left"
        >
          {/* Gold Pill Badge */}
          <motion.div variants={itemVariants} className="inline-block mb-5">
            <motion.span
              whileHover={{ scale: 1.04, y: -1 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FFD700] text-[#041E42] text-xs sm:text-sm font-semibold shadow-sm"
            >
              Welcome to Ilm-o-Umeed
            </motion.span>
          </motion.div>

          {/* Headline + Animated Spark Accent */}
          <motion.div variants={itemVariants} className="relative inline-block">
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] text-[#041E42]">
              Build a Brighter{' '}
              <span className="text-[#FFD700] drop-shadow-[0_1px_1px_rgba(4,30,66,0.25)]">
                Future
              </span>{' '}
              Together
            </h1>

            <motion.svg
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
              animate={{
                scale: [1, 1.12, 1],
                rotate: [0, 6, 0],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hidden sm:block absolute -top-3 -right-9 w-9 h-9 text-[#FFD700]"
            >
              <path
                d="M12 24L4 20M18 14L14 5M28 18L36 11"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.svg>
          </motion.div>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#09326C]/90 font-medium max-w-lg"
          >
            A place where learning meets opportunity. We provide quality
            education, modern facilities and a supportive environment for every
            child.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <motion.a
              href="/campus"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#041E42] text-white font-semibold text-sm shadow-lg hover:bg-[#09326C] transition-colors"
            >
              <span>Explore Our Campus</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setVideoOpen(true)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-3 px-3 py-2 rounded-full text-[#041E42] font-semibold text-sm hover:bg-white/70 transition-colors"
            >
              <span className="w-10 h-10 rounded-full border-2 border-[#09326C] flex items-center justify-center bg-white/80 group-hover:bg-[#FFD700] group-hover:border-[#041E42] transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
              <span>Watch Video</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-50 bg-[#041E42]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#041E42] border border-[#FFD700]/40 shadow-2xl p-6 text-white text-left"
            >
              <button
                type="button"
                aria-label="Close Video"
                onClick={() => setVideoOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#FFD700] hover:text-[#041E42] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-bold text-[#FFD700]">
                Ilm-o-Umeed Campus Tour
              </h3>
              <p className="mt-2 text-sm text-slate-200">
                Yahan apni campus intro video (`&lt;video src="..." controls /&gt;` ya YouTube embed) laga sakte hain.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}