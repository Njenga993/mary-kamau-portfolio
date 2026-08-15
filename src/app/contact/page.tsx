"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Handshake,
  MessageSquare,
  Briefcase,
  GraduationCap,
  Landmark,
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

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "marykamau27@gmail.com",
    href: "mailto:marykamau27@gmail.com",
    external: false,
  },
  {
    icon: "linkedin", // Fixed: Using string identifier for custom SVG
    label: "LinkedIn",
    value: "/in/mary-kamau-ma-8b1ba191",
    href: "https://linkedin.com/in/mary-kamau-ma-8b1ba191/",
    external: true,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Nairobi, Kenya",
    href: null,
    external: false,
  },
];

const servicePillars = [
  {
    icon: Landmark,
    title: "Care Reform Advisory",
    desc: "Guiding national and organizational alternative care strategies.",
    color: "bg-brand-blue",
    textColor: "text-white",
    ring: "ring-brand-blue/20",
  },
  {
    icon: Handshake,
    title: "Program Design",
    desc: "Building frameworks for youth transition and aftercare.",
    color: "bg-brand-orange",
    textColor: "text-white",
    ring: "ring-brand-orange/20",
  },
  {
    icon: GraduationCap,
    title: "Capacity Building",
    desc: "Training directors, social workers, and vocational trainers.",
    color: "bg-brand-blue-light",
    textColor: "text-brand-blue",
    ring: "ring-brand-blue-light/30",
  },
  {
    icon: Briefcase,
    title: "Operations Consulting",
    desc: "Multi-site governance, compliance, and budget stewardship.",
    color: "bg-brand-orange-light",
    textColor: "text-brand-orange",
    ring: "ring-brand-orange-light/30",
  },
  {
    icon: MessageSquare,
    title: "Speaking Engagements",
    desc: "Panelist and keynote voice on child protection and TVET.",
    color: "bg-brand-blue",
    textColor: "text-white",
    ring: "ring-brand-blue/20",
  },
];

const trustStats = [
  { number: "12+", label: "Years Experience" },
  { number: "2,500+", label: "Professionals Trained" },
  { number: "59", label: "Sites Directed" },
];

/* ═══════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════ */

export default function ContactPage() {
  return (
    <main>
      {/* ─────────────────────────────────────
          1. SPLIT INTRO — Text + "vCard" 
          Inspired by COWOC's clean welcome blocks
          ───────────────────────────────────── */}
      <section className="bg-brand-tint relative overflow-hidden">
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
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Copy & Trust Stats */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <div className="inline-flex items-center gap-2 mb-6">
                <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                  Get in Touch
                </span>
              </div>

              <motion.h1 
                className="font-heading text-brand-blue text-4xl md:text-[2.85rem] font-semibold leading-[1.1] tracking-tight mb-6"
                variants={fadeUp}
              >
                Let&apos;s build something{" "}
                <span className="text-brand-orange">meaningful</span> together.
              </motion.h1>

              <motion.p 
                className="font-body text-brand-slate text-base md:text-lg leading-relaxed mb-10 max-w-lg"
                variants={fadeUp}
              >
                Mary partners with organizations, government bodies, and
                funders who are serious about child protection, care reform,
                and vocational education in East Africa.
              </motion.p>

              {/* Trust Stats Row */}
              <motion.div 
                className="grid grid-cols-3 gap-4 p-4 bg-white rounded-xl border border-brand-slate/10 shadow-sm"
                variants={fadeUp}
              >
                {trustStats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-heading text-brand-blue text-2xl md:text-3xl font-bold leading-none">
                      {stat.number}
                    </p>
                    <p className="font-mono text-[9px] font-bold tracking-wider uppercase text-brand-slate mt-1.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: The "Digital Business Card" */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" as const, delay: 0.3 }}
            >
              {/* Decorative background shape */}
              <div className="absolute -top-6 -right-6 w-full h-full rounded-2xl bg-brand-blue/5 -z-10" />

              <div className="bg-white rounded-2xl shadow-lg border border-brand-slate/10 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-brand-slate/10">
                  {/* M Logo */}
                  <span className="w-14 h-14 bg-brand-blue rounded-xl flex items-center justify-center text-white font-heading font-bold text-2xl shadow-sm">
                    M
                  </span>
                  <div>
                    <h3 className="font-heading text-brand-blue text-lg font-semibold leading-tight">
                      Mary Wambui Kamau
                    </h3>
                    <p className="font-body text-brand-slate text-xs mt-0.5">
                      Child Protection & Education Systems Leader
                    </p>
                  </div>
                </div>

                {/* Contact Rows */}
                <div className="space-y-5">
                  {contactDetails.map((item) => {
                    // Check if the icon is our custom LinkedIn string
                    const IconComponent = typeof item.icon === "string" ? null : item.icon;
                    const Wrapper = item.href ? "a" : "div";
                    
                    return (
                      <Wrapper
                        key={item.label}
                        {...(item.href
                          ? {
                              href: item.href,
                              target: item.external ? "_blank" : undefined,
                              rel: item.external
                                ? "noopener noreferrer"
                                : undefined,
                            }
                          : {})}
                        className={`group flex items-center gap-4 p-3 -mx-3 rounded-lg transition-colors duration-200 ${
                          item.href
                            ? "hover:bg-brand-tint cursor-pointer"
                            : ""
                        }`}
                      >
                        <div className="w-10 h-10 rounded-lg bg-brand-tint group-hover:bg-brand-orange/10 flex items-center justify-center transition-colors">
                          {IconComponent ? (
                            <IconComponent
                              className="w-5 h-5 text-brand-blue group-hover:text-brand-orange transition-colors"
                              strokeWidth={1.5}
                            />
                          ) : (
                            /* Custom LinkedIn SVG */
                            <svg className="w-5 h-5 text-brand-blue group-hover:text-brand-orange transition-colors" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase text-brand-slate">
                            {item.label}
                          </p>
                          <p className="font-body text-sm text-brand-blue font-medium truncate">
                            {item.value}
                          </p>
                        </div>
                        {item.href && (
                          <ArrowUpRight
                            className="w-4 h-4 text-brand-slate/40 group-hover:text-brand-orange transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={2}
                          />
                        )}
                      </Wrapper>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          2. SERVICE PILLARS — Icon Grid
          ───────────────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          {/* Centered Header */}
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="inline-flex items-center gap-2 mb-4 justify-center">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                Open To
              </span>
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            </div>
            <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight" variants={fadeUp}>
              How Mary can help
            </motion.h2>
          </motion.div>

          {/* Grid */}
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {servicePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  className="group text-center p-6 rounded-xl border border-brand-slate/10 bg-brand-tint/30 
                             hover:bg-white hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                  variants={fadeUp}
                >
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl ${pillar.color} ring-4 ${pillar.ring} 
                                flex items-center justify-center mx-auto mb-4
                                transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon
                      className={`w-6 h-6 ${pillar.textColor}`}
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="font-heading text-brand-blue text-base font-semibold mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-brand-slate text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          3. FINAL CTA — "Relentless Pursuit" Style
          ───────────────────────────────────── */}
      <section className="relative bg-brand-blue overflow-hidden">
        {/* Dot texture */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Decorative massive text watermark */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" as const }}
        >
          <span className="font-heading text-[12rem] md:text-[18rem] font-bold text-white/[0.03] leading-none whitespace-nowrap">
            CONNECT
          </span>
        </motion.div>

        <motion.div 
          className="relative max-w-4xl mx-auto px-6 py-28 md:py-36 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.span 
            className="font-mono text-[10px] font-bold tracking-[0.3em] uppercase text-brand-orange mb-6 block"
            variants={fadeIn}
          >
            Ready?
          </motion.span>

          <motion.h2 
            className="font-heading text-white text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight mb-6"
            variants={fadeUp}
          >
            The best partnerships start with a single conversation.
          </motion.h2>

          <motion.p 
            className="font-body text-brand-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            variants={fadeUp}
          >
            No forms, no friction. Reach out directly and let&apos;s explore
            how her experience aligns with your goals.
          </motion.p>

          <motion.div variants={fadeUp}>
            <a
              href="mailto:marykamau27@gmail.com"
              className="inline-flex items-center gap-3 bg-brand-orange text-white font-body text-base font-semibold px-10 py-4 rounded-full hover:bg-white hover:text-brand-blue transition-all duration-300 shadow-lg"
            >
              <Mail className="w-5 h-5" strokeWidth={2} />
              Write to Mary
            </a>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}