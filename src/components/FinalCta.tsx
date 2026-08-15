"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS — matches every other section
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
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function FinalCta() {
  return (
    <section className="relative bg-brand-tint overflow-hidden">
      {/* Ambient dot texture, matches SelectedImpact / LeadershipCallout */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1e3a5f 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        className="relative max-w-3xl mx-auto px-6 py-20 md:py-28 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={staggerContainer}
      >
        <div className="inline-flex items-center gap-2 mb-6 justify-center">
          <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
            Connect
          </span>
          <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
        </div>

        <motion.h2
          className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight mb-4"
          variants={fadeUp}
        >
          Let&apos;s discuss how her experience can serve your work.
        </motion.h2>

        <motion.p
          className="font-body text-brand-slate text-base leading-relaxed mb-10 max-w-lg mx-auto"
          variants={fadeUp}
        >
          Whether you&apos;re building care programs, shaping policy, or
          developing vocational education pathways, Mary brings
          field-tested and policy-trusted expertise to the table.
        </motion.p>

        <motion.div variants={fadeUp}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-brand-orange text-brand-white font-body text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-brand-blue transition-colors duration-300 shadow-sm"
          >
            Start a conversation
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}