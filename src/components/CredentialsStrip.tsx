"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, ShieldCheck, Scale } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS — matches Hero / SelectedImpact / LeadershipCallout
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
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const credentials = [
  {
    step: "01",
    tag: "DEGREE",
    icon: GraduationCap,
    title: "MA Development Studies",
    detail: "First Class Honors — CUEA",
  },
  {
    step: "02",
    tag: "DEGREE",
    icon: BookOpen,
    title: "BA Social Work",
    detail: "First Class Honors — Moi University",
  },
  {
    step: "03",
    tag: "STAKEHOLDER",
    icon: ShieldCheck,
    title: "NCCS Policy Validation",
    detail: "Core Technical Stakeholder",
  },
  {
    step: "04",
    tag: "CERTIFICATION",
    icon: Scale,
    title: "Professional Mediator",
    detail: "Certified — Kenya School of Law",
  },
];

export default function CredentialsStrip() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
      {/* Section header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={staggerContainer}
      >
        <div className="flex items-center gap-3 mb-4 justify-center">
          <motion.span className="inline-block w-8 h-[2px] bg-brand-orange" variants={fadeIn} />
          <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
            Qualifications
          </span>
          <motion.span className="inline-block w-8 h-[2px] bg-brand-orange" variants={fadeIn} />
        </div>
        <motion.h2
          className="font-heading text-brand-blue text-2xl md:text-3xl font-semibold tracking-tight mb-14 md:mb-18 text-center"
          variants={fadeUp}
        >
          Credentials &amp; Accreditations
        </motion.h2>
      </motion.div>

      {/* Cards grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
      >
        {credentials.map((cred) => {
          const Icon = cred.icon;
          return (
            <motion.div
              key={cred.step}
              className="group relative bg-white rounded-lg shadow-sm border border-brand-slate/10 overflow-hidden
                         hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Numbered badge */}
              <div className="bg-brand-orange px-5 py-5 flex items-start justify-between">
                <span className="font-heading text-white text-4xl font-bold leading-none">
                  {cred.step}
                </span>
                <Icon
                  className="w-7 h-7 text-white/80 group-hover:text-white transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>

              {/* Content area */}
              <div className="px-5 py-6">
                <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-brand-orange/70">
                  {cred.tag}
                </span>
                <h3 className="font-heading text-brand-blue text-base font-semibold mt-1.5 mb-1 leading-snug">
                  {cred.title}
                </h3>
                <p className="font-body text-brand-slate text-xs leading-relaxed">
                  {cred.detail}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}