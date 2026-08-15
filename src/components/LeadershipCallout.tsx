"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS — matches Hero / SelectedImpact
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
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

export default function LeadershipCallout() {
  return (
    <section className="bg-brand-blue text-brand-white relative overflow-hidden">
      {/* Ambient dot texture, matches SelectedImpact's texture language */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-[0.85fr_1.15fr] gap-12 md:gap-16 items-center">
        {/* Portrait */}
        <motion.div
          className="relative flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="relative w-56 h-64 md:w-64 md:h-72">
            <div className="absolute -inset-3 border-2 border-brand-orange/30 rounded-3xl rotate-3" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl -rotate-2">
              <Image
                src="/images/image3.png"
                alt="Mary Wambui Kamau"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 224px, 256px"
              />
            </div>
            {/* Small accent dot */}
            <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-brand-orange border-4 border-brand-blue" />
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={staggerContainer}
        >
          <motion.span
            className="font-heading text-brand-orange text-7xl md:text-8xl leading-none block opacity-60 mb-[-1rem]"
            variants={fadeIn}
            aria-hidden="true"
          >
            &ldquo;
          </motion.span>
          <motion.p
            className="font-heading text-xl md:text-3xl leading-snug"
            variants={fadeUp}
          >
            A leadership profile built from the ground up — someone who
            earned institutional authority through direct field competence,
            then built the operational and policy infrastructure to scale
            that competence nationally.
          </motion.p>
          <motion.div
            className="flex items-center gap-3 mt-8"
            variants={fadeUp}
          >
            <span className="w-8 h-[2px] bg-brand-orange block" />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
              Mary Wambui Kamau
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}