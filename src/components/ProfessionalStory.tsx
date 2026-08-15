"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" as const } 
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.8, ease: "easeOut" as const } 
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
   PROFESSIONAL STORY COMPONENT
   ═════════════════════════════════════════ */

export function ProfessionalStory() {
  return (
    <section className="bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Image column — "Floating Frame" Design ── */}
          <motion.div 
            className="relative flex justify-center lg:justify-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative w-full max-w-md">
              {/* Background Offset Shape (The "Mat") */}
              <motion.div 
                className="absolute top-[5%] left-[5%] w-[90%] h-[90%] rounded-3xl bg-brand-blue/[0.06] backdrop-blur-sm border border-white/50 shadow-inner -rotate-3 z-0"
                initial={{ opacity: 0, rotate: -12 }}
                whileInView={{ opacity: 1, rotate: -3 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" as const, delay: 0.1 }}
              />

              {/* Main Image Frame */}
              <motion.div 
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.3 }}
              >
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/images/image8.png"
                    alt="Mary Wambui Kamau"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              </motion.div>

              {/* Washi Tape detail */}
              <motion.div 
                className="absolute top-[7%] left-[6%] w-16 h-8 -rotate-12 bg-white/80 backdrop-blur-[1px] shadow-sm z-20 rounded-sm"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.4 }}
                aria-hidden="true"
              />

              {/* Scattered Accent Dots */}
              <motion.div className="absolute top-[2%] right-[15%] w-3 h-3 rounded-full bg-brand-orange shadow-sm z-20" initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.9 }} aria-hidden="true" />
              <motion.div className="absolute bottom-[15%] left-[2%] w-4 h-4 rounded-full border-2 border-brand-blue/20 z-20" initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 }} aria-hidden="true" />

              {/* Floating pull-quote card */}
              <motion.div 
                className="absolute -bottom-4 right-0 lg:-right-6 z-40 bg-brand-orange text-white px-5 py-4 rounded-xl shadow-lg max-w-[260px]"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Quote className="w-5 h-5 mb-1.5 opacity-70" strokeWidth={1.5} />
                <p className="font-body text-xs leading-relaxed font-medium">
                  Protecting children isn&apos;t only about crisis response — it&apos;s about building lasting pathways to independence.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Text column ── */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {/* Standardized Header */}
            <div className="inline-flex items-center gap-2 mb-6">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                My Story
              </span>
            </div>

            <motion.h2 
              className="font-heading text-brand-blue text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight mb-6 leading-[1.15]"
              variants={fadeUp}
            >
              From frontline casework to{" "}
              <span className="text-brand-orange">institutional change</span>
            </motion.h2>

            <div className="space-y-5">
              <motion.p className="font-body text-brand-slate text-base md:text-lg leading-relaxed" variants={fadeUp}>
                Mary Wambui Kamau began her career doing the work most people
                only read about — tracing displaced families, responding to
                emergencies in crisis-affected regions, and reintegrating children
                into safe homes. That grounding shaped everything that followed.
              </motion.p>
              <motion.p className="font-body text-brand-slate text-base md:text-lg leading-relaxed" variants={fadeUp}>
                Over more than a decade, she moved from direct casework into
                institutional leadership, now directing a multi-site child-welfare
                operation and serving as a technical stakeholder in Kenya&apos;s
                National Care Reform process. Alongside that, she leads technical
                and vocational education programs, designing curricula and
                supervising trainers who prepare young people for independent
                livelihoods.
              </motion.p>

              {/* Inline Pull Quote */}
              <motion.div 
                className="relative my-8 pl-6 border-l-4 border-brand-orange"
                variants={fadeUp}
              >
                <Quote className="absolute -top-3 -left-4 w-7 h-7 text-brand-orange/30 -z-0" strokeWidth={1.5} />
                <p className="relative z-10 font-heading text-brand-blue text-lg md:text-xl font-semibold leading-snug italic">
                  Policy and practice have never been separate. Each informs the other.
                </p>
              </motion.div>

              <motion.p className="font-body text-brand-slate text-base md:text-lg leading-relaxed" variants={fadeUp}>
                Her career reflects a consistent throughline: protecting children
                isn&apos;t only about crisis response — it&apos;s about building the
                institutions, policies, and skills pathways that make long-term
                independence possible.
              </motion.p>
            </div>

            {/* CTA Button */}
            <motion.div variants={fadeUp}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-brand-blue text-white font-body text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-brand-orange transition-colors duration-300 shadow-sm"
              >
                Read her full story
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}