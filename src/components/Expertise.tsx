"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Landmark,
  DoorOpen,
  GraduationCap,
  Building2,
  Handshake,
} from "lucide-react";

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
   DATA
   ═══════════════════════════════════════════ */

const categories = [
  {
    title: "Child Protection & Family Care Systems",
    description:
      "Leading the design and oversight of care systems that keep children safe and connected to family wherever possible.",
    tags: ["Alternative care", "Family tracing", "Reintegration", "De-institutionalization"],
    icon: ShieldCheck,
    accent: "bg-brand-blue",
    ringColor: "ring-brand-blue/15",
    iconColor: "text-white",
  },
  {
    title: "National Policy & Care Reform",
    description:
      "Translating field-level insight into national policy through direct engagement with government bodies.",
    tags: ["NCCS & DCS", "Care reform validation", "AAC leadership"],
    icon: Landmark,
    accent: "bg-brand-orange",
    ringColor: "ring-brand-orange/15",
    iconColor: "text-white",
  },
  {
    title: "Life Readiness & Youth Transition",
    description:
      "Preparing youth aging out of institutional care for sustainable, independent lives.",
    tags: ["Aftercare framework", "Independent living", "Vocational pathways"],
    icon: DoorOpen,
    accent: "bg-brand-blue-light",
    ringColor: "ring-brand-blue-light/30",
    iconColor: "text-brand-blue",
  },
  {
    title: "Technical & Vocational Education Leadership",
    description:
      "Designing and delivering competency-based education that connects classroom learning to real livelihoods.",
    tags: ["CBET design", "Dual training", "Training of Trainers"],
    icon: GraduationCap,
    accent: "bg-brand-orange-light",
    ringColor: "ring-brand-orange-light/30",
    iconColor: "text-brand-orange",
  },
  {
    title: "Multi-Site Executive Operations",
    description:
      "Directing complex, multi-location programs with full financial and governance accountability.",
    tags: ["Budget stewardship", "Strategic planning", "Risk mitigation"],
    icon: Building2,
    accent: "bg-brand-blue",
    ringColor: "ring-brand-blue/15",
    iconColor: "text-white",
  },
  {
    title: "Partnerships & Resource Mobilization",
    description:
      "Building the external relationships that sustain program impact.",
    tags: ["Corporate partnerships", "Donor engagement", "Government relations"],
    icon: Handshake,
    accent: "bg-brand-orange",
    ringColor: "ring-brand-orange/15",
    iconColor: "text-white",
  },
];

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */

export function Expertise() {
  return (
    <section className="bg-brand-tint relative overflow-hidden">
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1e3a5f 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
        {/* ── Header ── */}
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
              What She Does
            </span>
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          </div>
          <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight mb-4" variants={fadeUp}>
            Areas of Expertise
          </motion.h2>
          <motion.p className="font-body text-brand-slate text-base leading-relaxed" variants={fadeUp}>
            Mary works across three connected disciplines — child protection,
            national policy, and technical education — because lasting impact
            requires all three.
          </motion.p>
        </motion.div>

        {/* ── Card Grid ── */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                className="group bg-white rounded-xl shadow-sm border border-brand-slate/10 overflow-hidden
                           hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                variants={fadeUp}
              >
                {/* 
                  HYDRATION FIX: 
                  The outer wrapper uses ONLY static classes. 
                  The inner wrapper takes the dynamic Framer Motion classes.
                */}
                <div className="p-6">
                  {/* Static outer ring container */}
                  <div className="w-14 h-14 rounded-xl ring-4 ring-slate-100/10 flex items-center justify-center mb-5 bg-brand-white">
                    {/* Dynamic inner icon container */}
                    <div className={`w-full h-full rounded-xl ${cat.accent} ${cat.ringColor} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                      <Icon
                        className={`w-6 h-6 ${cat.iconColor}`}
                        strokeWidth={1.8}
                      />
                    </div>
                  </div>

                  {/* Text */}
                  <h3 className="font-heading text-brand-blue text-base font-semibold leading-snug mb-2">
                    {cat.title}
                  </h3>
                  <p className="font-body text-brand-slate text-sm leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-semibold tracking-wide text-brand-blue/70 bg-brand-blue/[0.06] px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}