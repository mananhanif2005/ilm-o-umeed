import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  User,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import contactImg from '../../assets/images/contact-library.jpg';

const CONTACT_ITEMS = [
  {
    id: 'address',
    label: 'IUP Road, Rahim Yar Khan, Punjab',
    href: 'https://maps.google.com/?q=IUP+Road+Rahim+Yar+Khan',
    Icon: MapPin,
    external: true,
  },
  {
    id: 'phone',
    label: '+92 300 0000000',
    href: 'tel:+923000000000',
    Icon: Phone,
    external: false,
  },
  {
    id: 'email',
    label: 'info@ilm-o-umeed.edu.pk',
    href: 'mailto:info@ilm-o-umeed.edu.pk',
    Icon: Mail,
    external: false,
  },
  {
    id: 'website',
    label: 'www.ilm-o-umeed.edu.pk',
    href: 'https://www.ilm-o-umeed.edu.pk',
    Icon: Globe,
    external: true,
  },
];

export default function ContactSection({ showcaseImage = contactImg }) {
  const contactListRef = useRef(null);
  const formFieldsRef = useRef(null);

  const listInView = useInView(contactListRef, { once: true, amount: 0.25 });
  const formInView = useInView(formFieldsRef, { once: true, amount: 0.25 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden font-sans scroll-mt-32"
    >
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-[#FFD700]/10 blur-3xl"
      />

      {/* Bottom Navy & Gold Wave SVG */}
      <motion.svg
        initial={{ opacity: 0, y: 32 }}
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

      <div className="relative z-20 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 sm:gap-y-12 lg:gap-10 items-center">
          {/* 1. Left Curved Showcase Image (No outer border/BG wrapper) */}
          <motion.div
            initial={{ opacity: 0, x: -36, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg mx-auto lg:max-w-none lg:mx-0 lg:col-span-4"
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="group relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden"
            >
              <img
                src={showcaseImage}
                alt="Ilm-o-Umeed study desk and library"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* 2. Center Contact Info + 3 Main Circular Icons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-w-0 lg:col-span-4 text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-2.5">
              <span className="h-[1.5px] w-8 bg-[#FFD700]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#041E42]">
                Get in Touch
              </span>
              <span className="h-[1.5px] w-8 bg-[#FFD700]" />
            </div>

            <h2 className="mt-2 text-3xl min-[380px]:text-4xl sm:text-5xl font-extrabold tracking-tight text-[#041E42] leading-tight">
              Contact <span className="text-[#e6b800]">Us</span>
            </h2>

            <p className="mt-2 mx-auto max-w-md text-sm sm:text-base font-medium text-slate-600">
              We are here to help you. Feel free to reach out!
            </p>

            {/* Contact Rows with Gap Expansion Animation */}
            <motion.div
              ref={contactListRef}
              initial={{ gap: '12px' }}
              animate={listInView ? { gap: '16px' } : { gap: '12px' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-7 flex w-full max-w-md flex-col items-stretch lg:mx-0 lg:items-start"
            >
              {CONTACT_ITEMS.map((item, idx) => {
                const IconComp = item.Icon;
                const isHighlightIcon = idx < 3;

                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex w-full min-w-0 items-center gap-3 text-left sm:gap-4"
                  >
                    <motion.span
                      whileHover={{ scale: 1.12, rotate: -6 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className={`h-12 w-12 sm:h-14 sm:w-14 rounded-full flex items-center justify-center shrink-0 shadow-[0_8px_18px_rgba(4,30,66,0.2)] transition-colors duration-300 ${
                        isHighlightIcon
                          ? 'bg-gradient-to-br from-[#041E42] to-[#09326C] text-[#FFD700] group-hover:from-[#FFD700] group-hover:to-[#e6b800] group-hover:text-[#041E42]'
                          : 'bg-[#09326C]/90 text-white group-hover:bg-[#041E42] group-hover:text-[#FFD700]'
                      }`}
                    >
                      <IconComp className="h-5 w-5 sm:h-6 sm:w-6" />
                    </motion.span>

                    <span className="min-w-0 break-words text-sm sm:text-[15px] font-semibold text-[#041E42] group-hover:text-[#09326C] transition-colors">
                      {item.label}
                    </span>
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* 3. Right Message Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-w-0 lg:col-span-4"
          >
            <div className="rounded-[28px] bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(4,30,66,0.12)] overflow-hidden">
              {/* Navy Header Bar with Simple Animated Airplane */}
              <div className="bg-gradient-to-r from-[#041E42] to-[#09326C] px-6 py-4 flex items-center justify-center gap-2.5 text-white">
                <motion.span
                  animate={{ x: [0, 4, 0], y: [0, -3, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="inline-flex items-center justify-center"
                >
                  <Send className="w-4 h-4 text-[#FFD700]" />
                </motion.span>
                <h3 className="text-base sm:text-lg font-bold tracking-wide">
                  Send Us a Message
                </h3>
              </div>

              {/* Form Body with Gap Expansion */}
              <form onSubmit={handleSubmit} className="p-5 sm:p-6">
                <motion.div
                  ref={formFieldsRef}
                  initial={{ gap: '6px' }}
                  animate={formInView ? { gap: '14px' } : { gap: '6px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col"
                >
                  <label className="group relative flex items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 focus-within:border-[#041E42] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FFD700]/40 transition-all">
                    <User className="w-4 h-4 text-[#041E42] mr-3 shrink-0" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      className="w-full bg-transparent text-sm text-[#041E42] placeholder:text-slate-400 focus:outline-none"
                    />
                  </label>

                  <label className="group relative flex items-center rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 focus-within:border-[#041E42] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FFD700]/40 transition-all">
                    <Mail className="w-4 h-4 text-[#041E42] mr-3 shrink-0" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      required
                      className="w-full bg-transparent text-sm text-[#041E42] placeholder:text-slate-400 focus:outline-none"
                    />
                  </label>

                  <label className="group relative flex items-start rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 focus-within:border-[#041E42] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FFD700]/40 transition-all">
                    <MessageSquare className="w-4 h-4 text-[#041E42] mr-3 mt-0.5 shrink-0" />
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      required
                      className="w-full resize-none bg-transparent text-sm text-[#041E42] placeholder:text-slate-400 focus:outline-none"
                    />
                  </label>
                </motion.div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-5 w-full rounded-xl bg-gradient-to-r from-[#FFD700] to-[#e6b800] text-[#041E42] font-extrabold text-sm sm:text-base py-3 px-5 shadow-[0_10px_24px_rgba(230,184,0,0.32)] hover:from-[#041E42] hover:to-[#09326C] hover:text-[#FFD700] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message sent! We will get back to you soon.</span>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}