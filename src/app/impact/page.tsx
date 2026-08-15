"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  DoorOpen,
  Landmark,
  GraduationCap,
  Building2,
  ShieldCheck,
  Monitor,
  ArrowRight,
  Quote,
  Target,
  Lightbulb,
  CheckCircle2,
  Sparkles,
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

const stories = [
  {
    step: "01",
    tag: "FRAMEWORK",
    title: "Pioneering a Life Readiness and Aftercare Framework",
    icon: DoorOpen,
    badge: "bg-brand-blue",
    ring: "ring-brand-blue/20",
    iconColor: "text-white",
    image: "/images/image1.png",
    context: "Youth transitioning out of institutional care in Kenya often lack structured support for independent living.",
    challenge: "No consistent framework existed to prepare youth leaving care for vocational, financial, and life independence.",
    role: "As Country Director, she pioneered the framework.",
    approach: "Combined vocational skills training, independent-living competencies, and livelihood planning into a structured transition model.",
    result: "A functioning Life Readiness and Aftercare framework now supports youth aging out of institutional care.",
    matters: "Demonstrates original program design, not just program delivery — a hallmark of senior leadership.",
  },
  {
    step: "02",
    tag: "POLICY",
    title: "Shaping Kenya's National Care Reform",
    icon: Landmark,
    badge: "bg-brand-orange",
    ring: "ring-brand-orange/20",
    iconColor: "text-white",
    image: "/images/image2.png",
    context: "Kenya has been undergoing a national process to reform alternative care and de-institutionalization policy.",
    challenge: "Policy needed grounding in real operational and field experience, not just government drafting.",
    role: "Core technical stakeholder alongside NCCS and DCS.",
    approach: "Contributed field and institutional expertise to validate Alternative Care and Transitioning Guidelines.",
    result: "Directly shaped national guidelines that will affect care practice across Kenya.",
    matters: "Positions her at the policy table, not just as an implementer of policy — rare institutional credibility.",
  },
  {
    step: "03",
    tag: "WORKFORCE",
    title: "Training Kenya's Child-Protection Workforce",
    icon: GraduationCap,
    badge: "bg-brand-blue-light",
    ring: "ring-brand-blue-light/20",
    iconColor: "text-brand-blue",
    image: "/images/image3.png",
    context: "Institutional care quality depends on the competence of directors, social workers, and caregivers.",
    challenge: "A large, dispersed workforce of care professionals needed consistent training in case management and child protection.",
    role: "Designed and delivered training as part of her Country Director role.",
    approach: "Conducted needs assessments, then designed and delivered training programs on institutional management and child protection.",
    result: "Over 2,500 directors, social workers, administrators, and caregivers trained.",
    matters: "A multiplier story — her impact scales through the people she equips, not only direct service.",
  },
  {
    step: "04",
    tag: "OPERATIONS",
    title: "Directing a Multi-Site Care Network at National Scale",
    icon: Building2,
    badge: "bg-brand-orange-light",
    ring: "ring-brand-orange-light/20",
    iconColor: "text-brand-orange",
    image: "/images/image7.png",
    context: "Coordinating child welfare across many independent children's homes/CCIs requires strong operational infrastructure.",
    challenge: "Maintaining financial transparency, compliance, and consistent standards across 59 sites.",
    role: "Country Director, direct executive oversight.",
    approach: "Directed operational infrastructure, managed a CAD $420,000 annual impact budget, and maintained GDPR-compliant reporting for over 2,500 beneficiaries.",
    result: "Sustained multi-site operations at scale with financial and regulatory integrity.",
    matters: "Demonstrates institutional governance capability that funders and government partners specifically look for.",
  },
  {
    step: "05",
    tag: "CRISIS RESPONSE",
    title: "Crisis Response and Family Reintegration",
    icon: ShieldCheck,
    badge: "bg-brand-blue",
    ring: "ring-brand-blue/20",
    iconColor: "text-white",
    image: "/images/image5.png",
    context: "Children in crisis-affected areas — including Mpeketoni, Baringo, Turkana, and Samburu — needed emergency protection response.",
    challenge: "Rapid response was required across diverse and often remote crisis settings, including climate shocks and conflict.",
    role: "Social Worker & Child Protection Officer coordinating rescue and case management.",
    approach: "End-to-end case management — tracing families, coordinating emergency interventions, and working with communities on alternative care education.",
    result: "50+ children successfully reintegrated with biological families; 200+ children placed in registered places of safety.",
    matters: "The field credibility that underpins everything she does at the policy and executive level — she has done the hardest version of this work herself.",
  },
  {
    step: "06",
    tag: "EDTECH",
    title: "Bringing Digital Pedagogy into Technical and Vocational Education",
    icon: Monitor,
    badge: "bg-brand-orange",
    ring: "ring-brand-orange/20",
    iconColor: "text-white",
    image: "/images/image6.png",
    context: "TVET institutions needed to modernize instructional delivery.",
    challenge: "Shifting traditionally in-person training environments toward hybrid and digital-first delivery.",
    role: "Head of Department / Senior Vocational Trainer, leading change management.",
    approach: "Integrated Moodle LMS, MS Teams, Zoom, Google Workspace, Kahoot!, and Quizizz into hybrid/online learning delivery.",
    result: "Departmental shift toward blended learning and gamified assessment.",
    matters: "Shows she leads institutional modernization, not just traditional classroom instruction — relevant to EdTech and donor partners.",
  },
];

/* ═══════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════ */

export default function ImpactPage() {
  return (
    <main>
      {/* ─────────────────────────────────────
          1. EDITORIAL HERO 
          ───────────────────────────────────── */}
      <section className="relative bg-white overflow-hidden min-h-[70vh] flex items-center">
        {/* Massive background number */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" as const }}
        >
          <span className="font-heading text-[15rem] md:text-[25rem] font-bold text-brand-blue/[0.03] leading-none whitespace-nowrap mix-blend-multiply">
            06
          </span>
        </motion.div>

        {/* Geometric accents */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-brand-orange/10 rotate-12 rounded-sm hidden lg:block" aria-hidden="true" />
        <div className="absolute bottom-20 left-20 w-20 h-20 bg-brand-blue/[0.04] rounded-full hidden lg:block" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <div className="inline-flex items-center gap-2 mb-6 justify-center">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                Impact &amp; Work
              </span>
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            </div>

            <motion.h1 
              className="font-heading text-brand-blue text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-8"
              variants={fadeUp}
            >
              The work behind the{" "}
              <span className="relative inline-block text-brand-orange">
                numbers
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M2 8C40 2 80 3 100 6C120 9 160 4 198 8" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p className="font-body text-brand-slate text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12" variants={fadeUp}>
              A closer look at how Mary&apos;s work moves from field practice into institutional and national-level impact.
            </motion.p>

            {/* Stat badges */}
            <motion.div className="flex flex-wrap justify-center gap-4 md:gap-6" variants={fadeUp}>
              {[
                { num: "6", label: "Impact stories" },
                { num: "2,500+", label: "People trained" },
                { num: "59", label: "Sites directed" },
              ].map((s) => (
                <div key={s.label} className="bg-brand-tint border border-brand-slate/10 rounded-xl px-6 py-4 min-w-[140px]">
                  <p className="font-heading text-brand-blue text-3xl font-bold leading-none">{s.num}</p>
                  <p className="font-mono text-[9px] font-bold tracking-wider uppercase text-brand-slate mt-1.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60V30C360 60 720 0 1080 30C1260 45 1380 50 1440 40V60H0Z" fill="#F0F4F8" />
          </svg>
        </div>
      </section>

      {/* ─────────────────────────────────────
          2. CASE STUDIES
          ───────────────────────────────────── */}
      <section className="relative bg-brand-tint">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #1e3a5f 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <motion.div 
            className="grid lg:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {stories.map((story) => {
              const Icon = story.icon;
              return (
                <motion.div
                  key={story.step}
                  className="group bg-white rounded-xl shadow-sm border border-brand-slate/10 overflow-hidden
                             hover:shadow-xl hover:border-brand-orange/30 transition-all duration-300 flex flex-col"
                  variants={fadeUp}
                >
                  {/* Image Header - Fixed aspect ratio to prevent cropping */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                    <motion.div 
                      className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-700"
                    >
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </motion.div>
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    {/* Numbered Badge */}
                    <div className={`absolute bottom-4 left-4 w-14 h-14 ${story.badge} rounded-xl flex items-center justify-center shadow-lg`}>
                      <span className="font-heading text-white text-2xl font-bold">{story.step}</span>
                    </div>

                    {/* Icon Badge */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-brand-blue" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Title */}
                    <div className="mb-5">
                      <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-brand-orange/70">
                        {story.tag}
                      </span>
                      <h2 className="font-heading text-brand-blue text-xl font-semibold leading-snug mt-1">
                        {story.title}
                      </h2>
                    </div>

                    {/* 4-field grid */}
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4 mb-6 flex-1">
                      <Field
                        icon={<Target className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        label="Context"
                        text={story.context}
                      />
                      <Field
                        icon={<Lightbulb className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        label="Challenge"
                        text={story.challenge}
                      />
                      <Field
                        icon={<Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        label="Her role"
                        text={story.role}
                      />
                      <Field
                        icon={<Monitor className="w-3.5 h-3.5" strokeWidth={1.5} />}
                        label="Approach"
                        text={story.approach}
                      />
                    </div>

                    {/* Result + Why it matters - Safely contained footer */}
                    <div className="mt-auto pt-5 border-t border-brand-slate/10 bg-brand-tint/30 rounded-b-lg -mx-6 -mb-6 px-6 pb-6 pt-5 grid sm:grid-cols-2 gap-4">
                      <div className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="font-mono text-[8px] font-bold tracking-[0.2em] uppercase text-brand-blue/60 mb-1">Result</p>
                          <p className="font-body text-brand-blue text-xs leading-relaxed font-medium">{story.result}</p>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <Quote className="w-4 h-4 text-brand-orange mt-0.5 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="font-mono text-[8px] font-bold tracking-[0.2em] uppercase text-brand-orange/60 mb-1">Why it matters</p>
                          <p className="font-body text-brand-slate text-xs leading-relaxed">{story.matters}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          3. CTA
          ───────────────────────────────────── */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute top-0 left-0 right-0 translate-y-[-99%]">
          <svg viewBox="0 0 1440 50" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50V25C360 50 720 10 1080 30C1260 40 1380 45 1440 35V50H0Z" fill="#ffffff" />
          </svg>
        </div>

        <motion.div 
          className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <div className="inline-flex items-center gap-2 mb-6 justify-center">
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">Connect</span>
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          </div>

          <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight mb-4" variants={fadeUp}>
            See where this experience could apply to your work.
          </motion.h2>
          
          <motion.p className="font-body text-brand-slate text-base mb-8 max-w-lg mx-auto" variants={fadeUp}>
            From care reform to workforce training to institutional modernization — Mary brings over a decade of field-tested expertise to every engagement.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-brand-orange text-white font-body text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-brand-blue transition-colors duration-300 shadow-sm"
            >
              Start a conversation
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}

/* ═══════════════════════════════════════════
   FIELD SUB-COMPONENT
   ═══════════════════════════════════════════ */

function Field({
  icon,
  label,
  text,
}: {
  icon: React.ReactNode;
  label: string;
  text: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-brand-orange/60">{icon}</span>
        <span className="font-mono text-[8px] font-bold tracking-[0.2em] uppercase text-brand-orange/70">
          {label}
        </span>
      </div>
      <p className="font-body text-brand-slate text-xs leading-relaxed">
        {text}
      </p>
    </div>
  );
}