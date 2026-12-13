import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { ArrowRight } from 'lucide-react';
import groupCampusImg from '../../assets/images/about-group.jpg'; // apni single group pic ka path/naam check kar lein

const STATS = [
  { id: 'years', value: 20, suffix: '+', label: 'Years of Excellence', color: '#FFD700' },
  { id: 'faculty', value: 150, suffix: '+', label: 'Dedicated Faculty', color: '#09326C' },
  { id: 'students', value: 2500, suffix: '+', label: 'Happy Students', color: '#FFD700' },
  { id: 'ratio', value: 25, suffix: ':1', label: 'Student Teacher Ratio', color: '#041E42' },
  { id: 'activities', value: 15, suffix: '+', label: 'Sports & Co-curricular Activities', color: '#09326C' },
  { id: 'safety', value: 100, suffix: '%', label: 'Safe & Secure Campus', color: '#FFD700' },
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
      // easeOutCubic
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

function Mini3DToken({ color = '#FFD700' }) {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.9;
    meshRef.current.rotation.x = Math.sin(performance.now() * 0.0015) * 0.25;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.45}>
      <RoundedBox
        ref={meshRef}
        args={[1.45, 1.45, 0.45]}
        radius={0.28}
        smoothness={4}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.45}
          roughness={0.25}
        />
      </RoundedBox>
    </Float>
  );
}

function Stat3DIcon({ color }) {
  const [webglFailed, setWebglFailed] = useState(false);

  if (webglFailed) {
    return (
      <span
        className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md border border-[#041E42]/15 shrink-0"
        style={{ backgroundColor: color }}
      >
        <span className="w-3.5 h-3.5 rounded-full bg-[#041E42]" />
      </span>
    );
  }

  return (
    <div className="w-12 h-12 shrink-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.2], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setWebglFailed(true);
          });
        }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <Mini3DToken color={color} />
      </Canvas>
    </div>
  );
}

export default function AboutSection({ image = groupCampusImg }) {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });

  return (
    <section
      id="about"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden font-sans"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        {/* Left Side: Single Group Photo */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.35 }}
            className="relative rounded-3xl overflow-hidden shadow-xl"
          >
            <img
              src={image}
              alt="Ilm-o-Umeed students and teachers group photo"
              className="w-full h-full object-cover object-center"
            />
           
          </motion.div>

          {/* Subtle Gold Corner Accent */}
          <div
            aria-hidden="true"
            className="hidden sm:block -z-10 absolute -bottom-4 -left-4 w-36 h-36 rounded-3xl bg-[#FFD700]/25"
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
          <span className="inline-block text-xs sm:text-sm font-extrabold tracking-widest uppercase text-[#FFD700] drop-shadow-[0_1px_0_rgba(4,30,66,0.2)]">
            WELCOME TO ILM-O-UMEED
          </span>

          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#041E42] leading-[1.12] tracking-tight">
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

          {/* Counters Card with 3D Icons */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-8 rounded-3xl bg-white border border-slate-200/80 shadow-[0_14px_38px_rgba(4,30,66,0.08)] overflow-hidden"
          >
            {/* Top Gold Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#041E42] via-[#FFD700] to-[#041E42]" />

            <div className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {STATS.map((stat) => (
                <motion.div
                  key={stat.id}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex items-start gap-3.5 text-left rounded-2xl p-2 hover:bg-slate-50/90 transition-colors"
                >
                  <Stat3DIcon color={stat.color} />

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
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}