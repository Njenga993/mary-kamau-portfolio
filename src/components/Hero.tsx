"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-0 md:pt-20 md:pb-0">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center min-h-[85vh] md:min-h-[90vh]">
          {/* ── Text column ── */}
          <motion.div
            className="relative z-10 pb-16 md:pb-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                
              </span>
            </div>

            <motion.h1
              className="font-heading text-brand-blue text-4xl md:text-[2.85rem] lg:text-[3.25rem] font-semibold leading-[1.1] tracking-tight"
              variants={fadeUp}
            >
              Building the{" "}
              <span className="relative inline-block text-brand-orange">
                systems
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M2 8C40 2 80 3 100 6C120 9 160 4 198 8" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              that carry Kenya&apos;s most vulnerable youth into independence.
            </motion.h1>

            <motion.p
              className="font-body text-brand-slate text-base md:text-lg leading-relaxed mt-6 max-w-lg"
              variants={fadeUp}
            >
              For over 12 years, Mary Wambui Kamau has worked at every level
              of Kenya&apos;s child-welfare and vocational-education landscape
              — from tracing displaced children in crisis zones to shaping
              the national policies now guiding alternative care.
            </motion.p>

            <motion.div className="flex flex-wrap items-center gap-4 mt-8" variants={fadeUp}>
              <a
                href="#impact"
                className="inline-flex items-center gap-2 bg-brand-orange text-white font-body text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-brand-blue transition-colors duration-300 shadow-sm"
              >
                See her impact
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-2 border-brand-blue/20 text-brand-blue font-body text-sm font-semibold px-7 py-3.5 rounded-full hover:border-brand-blue hover:bg-brand-blue hover:text-white transition-all duration-300"
              >
                Start a conversation
              </Link>
            </motion.div>

            <motion.div className="flex items-center gap-3 mt-8" variants={fadeUp}>
              <div className="flex -space-x-2">
                {["bg-brand-blue", "bg-brand-orange", "bg-brand-blue-light"].map((bg, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full ${bg} border-2 border-white`} />
                ))}
              </div>
              <p className="font-body text-brand-slate text-xs">
                Trusted by{" "}
                <span className="font-semibold text-brand-blue">
                  59 children&apos;s homes
                </span>{" "}
                across Kenya
              </p>
            </motion.div>
          </motion.div>

          {/* ── Image column — "Floating Frame" Portfolio Design ── */}
          <div className="relative flex justify-center items-center md:min-h-[600px]">
            <div className="relative w-72 h-[28rem] md:w-80 md:h-[32rem] lg:w-[24rem] lg:h-[34rem]">
              
              {/* Background Offset Shape (The "Mat") */}
              <motion.div 
                className="absolute top-[5%] left-[5%] w-[90%] h-[90%] rounded-3xl bg-brand-blue/[0.06] backdrop-blur-sm border border-white/50 shadow-inner -rotate-3 z-0"
                initial={{ opacity: 0, rotate: -12 }}
                whileInView={{ opacity: 1, rotate: -3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" as const, delay: 0.1 }}
              />

              {/* Main Image Frame - Safe Aspect Ratio to prevent cropping */}
              <motion.div 
                className="relative z-10 w-[85%] h-[85%] mx-auto my-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.3 }}
              >
                <div className="relative w-full h-full aspect-[4/5]">
                  <Image
                    src="/images/image3.png"
                    alt="Mary Wambui Kamau"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 244px, (max-width: 1024px) 272px, 326px"
                    priority
                  />
                </div>
              </motion.div>

              {/* "Washi Tape" detail top-left of frame */}
              <motion.div 
                className="absolute top-[7%] left-[6%] w-16 h-8 -rotate-12 bg-white/80 backdrop-blur-[1px] shadow-sm z-20 rounded-sm"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.4 }}
                aria-hidden="true"
              />

              {/* Scattered Accent Dots */}
              <motion.div
                className="absolute top-[2%] right-[15%] w-3 h-3 rounded-full bg-brand-orange shadow-sm z-20"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.4 }}
                aria-hidden="true"
              />
              <motion.div
                className="absolute bottom-[15%] left-[2%] w-4 h-4 rounded-full border-2 border-brand-blue/20 z-20"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.4 }}
                aria-hidden="true"
              />
              <motion.div
                className="absolute top-[45%] -right-[2%] w-2.5 h-2.5 rounded-full bg-brand-blue-light z-20"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.1, duration: 0.4 }}
                aria-hidden="true"
              />

              {/* Floating tag badge — bottom-right */}
              <motion.div
                className="absolute -bottom-3 right-[-5%] md:right-[-15%] z-40 bg-white rounded-xl shadow-lg px-4 py-3 border border-brand-slate/10"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <p className="font-heading text-brand-blue text-xl font-bold leading-none">
                  12+
                </p>
                <p className="font-body text-brand-slate text-[10px] mt-0.5">
                  Years of impact
                </p>
              </motion.div>

              {/* Floating role badge — top-left offset */}
              <motion.div
                className="absolute -top-3 left-[-5%] md:left-[-15%] z-40 bg-brand-orange text-white rounded-full px-4 py-2 shadow-md"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <span className="font-body text-xs font-semibold whitespace-nowrap">
                  Child Protection Leader
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 60V30C240 0 480 0 720 20C960 40 1200 50 1440 30V60H0Z"
            fill="var(--color-brand-tint, #F0F4F8)"
          />
        </svg>
      </div>
    </section>
  );
}