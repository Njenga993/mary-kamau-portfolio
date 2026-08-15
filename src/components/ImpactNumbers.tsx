"use client";

import { motion } from "framer-motion";
import { Award, Home, HeartHandshake, GraduationCap, Wallet } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS
   ═════════════════════════════════════════ */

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
   DATA
   ═══════════════════════════════════════════ */

const stats = [
  {
    icon: Award,
    number: "12+",
    bigNum: "01",
    label: "Years of leadership",
    color: "bg-brand-blue",
    ring: "ring-brand-blue/20",
    iconColor: "text-white",
  },
  {
    icon: Home,
    number: "59",
    bigNum: "02",
    label: "Partner children's homes overseen",
    color: "bg-brand-orange",
    ring: "ring-brand-orange/20",
    iconColor: "text-white",
  },
  {
    icon: HeartHandshake,
    number: "2,500+",
    bigNum: "03",
    label: "Beneficiaries served",
    color: "bg-brand-blue-light",
    ring: "ring-brand-blue-light/20",
    iconColor: "text-brand-blue",
  },
  {
    icon: GraduationCap,
    number: "2,500+",
    bigNum: "04",
    label: "Professionals trained",
    color: "bg-brand-orange-light",
    ring: "ring-brand-orange-light/20",
    iconColor: "text-brand-orange",
  },
  {
    icon: Wallet,
    number: "CAD $420k",
    bigNum: "05",
    label: "Impact budget managed",
    color: "bg-brand-blue",
    ring: "ring-brand-blue/20",
    iconColor: "text-white",
  },
];

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */

export default function ImpactNumbers() {
  return (
    <section id="impact" className="bg-brand-tint relative overflow-hidden">
      {/* Subtle decorative dots pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1e3a5f 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
        {/* ── Section Header ── */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-14 md:mb-18"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
              My Impact
            </span>
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          </div>
          <motion.h2 
            className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight"
            variants={fadeUp}
          >
            Numbers that speak to My commitment
          </motion.h2>
        </motion.div>

        {/* ── Stats Grid ── */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="group relative bg-white rounded-xl shadow-sm border border-brand-slate/10 overflow-hidden p-6 text-center
                           hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                variants={fadeUp}
              >
                {/* Large decorative background number */}
                <motion.span
                  className="absolute -top-8 left-1/2 -translate-x-1/2 font-heading text-[7rem] md:text-[8rem] lg:text-[9rem] font-bold leading-none select-none pointer-events-none text-brand-blue/30 group-hover:text-brand-blue/40 transition-colors duration-500"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" as const }}
                  aria-hidden="true"
                >
                  {stat.bigNum}
                </motion.span>

                {/* Icon circle */}
                <div
                  className={`
                    relative z-10 w-14 h-14 rounded-full ${stat.color}
                    flex items-center justify-center mb-5 mx-auto
                    ring-4 ${stat.ring}
                    transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg
                  `}
                >
                  <Icon
                    className={`w-6 h-6 ${stat.iconColor}`}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Stat number */}
                <p className="relative z-10 font-heading text-brand-blue text-3xl md:text-4xl font-bold tracking-tight leading-none">
                  {stat.number}
                </p>

                {/* Divider line */}
                <span className="block w-5 h-[2px] bg-brand-blue/20 my-3 mx-auto" />

                {/* Label */}
                <p className="relative z-10 font-body text-brand-slate text-xs md:text-sm leading-relaxed max-w-[180px] mx-auto">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}