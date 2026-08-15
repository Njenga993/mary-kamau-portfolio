"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { DoorOpen, Landmark, GraduationCap, ArrowRight } from "lucide-react";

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
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const stories = [
  {
    step: "01",
    tag: "FRAMEWORK",
    title: "Pioneering a Life Readiness and Aftercare Framework",
    hook:
      "Preparing youth aging out of institutional care for independent life — a first-of-its-kind model in Kenya's alternative-care landscape.",
    icon: DoorOpen,
    badge: "bg-brand-blue",
    image: "/images/image1.png",
  },
  {
    step: "02",
    tag: "POLICY",
    title: "Shaping Kenya's National Care Reform",
    hook:
      "A core technical stakeholder validating national alternative-care guidelines alongside the NCCS and Department of Children's Services.",
    icon: Landmark,
    badge: "bg-brand-orange",
    image: "/images/image2.png",
  },
  {
    step: "03",
    tag: "WORKFORCE",
    title: "Training Kenya's Child-Protection Workforce",
    hook:
      "Over 2,500 directors, social workers, and caregivers trained — raising the standard of care across dozens of partner institutions.",
    icon: GraduationCap,
    badge: "bg-brand-blue-light",
    image: "/images/image3.png",
  },
];

/* ═══════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════ */

export default function SelectedImpact() {
  return (
    <section className="relative bg-brand-tint overflow-hidden">
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1e3a5f 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={staggerContainer}
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                Impact
              </span>
            </div>
            <motion.h2
              className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight max-w-md"
              variants={fadeUp}
            >
              Selected impact stories
            </motion.h2>
          </div>

          <motion.div variants={fadeUp}>
            <Link
              href="/impact"
              className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-brand-blue hover:text-brand-orange transition-colors duration-200 whitespace-nowrap"
            >
              View all impact
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {stories.map((story) => {
            const Icon = story.icon;
            return (
              <motion.div
                key={story.step}
                className="group bg-white rounded-lg shadow-sm border border-brand-slate/10 overflow-hidden
                           hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* Image with numbered badge + icon overlay */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                  <motion.div
                    className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-700"
                  >
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </motion.div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <div
                    className={`absolute bottom-4 left-4 w-12 h-12 ${story.badge} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <span className="font-heading text-white text-xl font-bold">
                      {story.step}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                    <Icon className="w-4.5 h-4.5 text-brand-blue" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="px-5 py-6">
                  <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-brand-orange/70">
                    {story.tag}
                  </span>
                  <h3 className="font-heading text-brand-blue text-base font-semibold mt-1.5 mb-2 leading-snug">
                    {story.title}
                  </h3>
                  <p className="font-body text-brand-slate text-sm leading-relaxed mb-5">
                    {story.hook}
                  </p>

                  <Link
                    href="/impact"
                    className="group/link inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-blue hover:text-brand-orange transition-colors duration-200"
                  >
                    Read the full story
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                      strokeWidth={2.5}
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}