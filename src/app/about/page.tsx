"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ScrollText,
  Award,
  Users,
  Briefcase,
  Quote,
  ArrowRight,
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

const timeline = [
  { year: "2012 – 2014", org: "Filadelfia Women Crisis Centre · IEBC · Gilgil Sub-County Social Services", role: "Attaché / Presiding Officer / Intern", note: "Entry into community casework, civic administration, and governance." },
  { year: "Jan – Mar 2014", org: "Sustainable Energy Strategies", role: "Community Development Officer", note: "Educated 200+ farmers on organic farming and biogas energy." },
  { year: "2014 – 2021", org: "Child Welfare Society of Kenya", role: "Social Worker & Child Protection Officer", note: "Reintegrated 50+ children, placed 200+ in registered safety, crisis-zone response." },
  { year: "2021 – 2026", org: "Naivasha TVC, Ministry of Education (TVET)", role: "Head of Department / Senior Vocational Trainer", note: "Supervised 15+ trainers, led CBET curriculum design and EdTech integration." },
  { year: "2022 – Present", org: "Lift the Children (Kenya)", role: "Country Director", note: "Directs 59 partner homes, $420k CAD budget, National Care Reform stakeholder." },
  { year: "2026 – Present", org: "Nachu TVC", role: "Senior Vocational and Technical Trainer", note: "Coordinates Dual Training and IGA programs; OSHA committee member." },
];

const timelineBadges = ["bg-brand-blue", "bg-brand-orange", "bg-brand-blue-light", "bg-brand-orange-light", "bg-brand-blue", "bg-brand-orange"];

const credentials = [
  { step: "01", tag: "DEGREE", icon: GraduationCap, title: "MA in Development Studies", detail: "First Class Honors — Catholic University of Eastern Africa", badge: "bg-brand-blue", ring: "ring-brand-blue/20", iconColor: "text-white" },
  { step: "02", tag: "DEGREE", icon: GraduationCap, title: "BA in Social Work", detail: "First Class Honors — Moi University", badge: "bg-brand-orange", ring: "ring-brand-orange/20", iconColor: "text-white" },
  { step: "03", tag: "IN PROGRESS", icon: ScrollText, title: "Diploma in Technical Trainer Education", detail: "Kenya School of TVET — expected 2026", badge: "bg-brand-blue-light", ring: "ring-brand-blue-light/20", iconColor: "text-brand-blue" },
  { step: "04", tag: "CERTIFICATION", icon: Award, title: "Professional Mediator", detail: "Kenya School of Law / CAMELS", badge: "bg-brand-orange-light", ring: "ring-brand-orange-light/20", iconColor: "text-brand-orange" },
  { step: "05", tag: "STAKEHOLDER", icon: Users, title: "NCCS Policy Validation Team", detail: "Core Technical Stakeholder — National Council for Children's Services", badge: "bg-brand-blue", ring: "ring-brand-blue/20", iconColor: "text-white" },
  { step: "06", tag: "MEMBERSHIP", icon: Users, title: "Professional Bodies", detail: "Kenya National Association of Social Workers · Social Work Educators", badge: "bg-brand-orange", ring: "ring-brand-orange/20", iconColor: "text-white" },
];

const leadershipStats = [
  { number: "59", label: "Partner homes directed" },
  { number: "CAD $420k", label: "Annual impact budget" },
  { number: "2,500+", label: "Professionals trained" },
  { number: "15+", label: "Trainers supervised" },
];

/* ═══════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════ */

export default function AboutPage() {
  return (
    <main>
      {/* ─────────────────────────────────────
          1. EDITORIAL HERO — No Image, High Impact
          ───────────────────────────────────── */}
      <section className="relative bg-white overflow-hidden min-h-[75vh] flex items-center">
        {/* Massive background numbers */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" as const }}
        >
          <span className="font-heading text-[10rem] md:text-[20rem] font-bold text-brand-blue/[0.03] leading-none whitespace-nowrap mix-blend-multiply">
            12+
          </span>
        </motion.div>

        <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <div className="inline-flex items-center gap-2 mb-6 justify-center">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">About Mary</span>
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            </div>

            <motion.h1 className="font-heading text-brand-blue text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-8" variants={fadeUp}>
              From frontline casework to{" "}
              <span className="relative inline-block text-brand-orange">
                institutional
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M2 8C40 2 80 3 100 6C120 9 160 4 198 8" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              change.
            </motion.h1>

            <motion.p className="font-body text-brand-slate text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12" variants={fadeUp}>
              A career that moved from tracing displaced children in crisis zones to shaping Kenya&apos;s national alternative care guidelines — because lasting impact requires both.
            </motion.p>

            <motion.div className="flex flex-wrap justify-center gap-4 md:gap-6" variants={fadeUp}>
              {[
                { num: "12+", label: "Years Experience" },
                { num: "59", label: "Sites Directed" },
                { num: "2,500+", label: "Professionals Trained" },
              ].map((s) => (
                <div key={s.label} className="bg-brand-tint border border-brand-slate/10 rounded-xl px-6 py-4 min-w-[140px]">
                  <p className="font-heading text-brand-blue text-3xl font-bold leading-none">{s.num}</p>
                  <p className="font-mono text-[9px] font-bold tracking-wider uppercase text-brand-slate mt-1.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60V30C360 60 720 0 1080 30C1260 45 1380 50 1440 40V60H0Z" fill="#F0F4F8" />
          </svg>
        </div>
      </section>

      {/* ─────────────────────────────────────
          2. LONG-FORM STORY + IMAGE
          ───────────────────────────────────── */}
      <section className="bg-brand-tint relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-28">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Text Column */}
            <motion.div 
              className="lg:col-span-3 space-y-6 font-body text-brand-slate text-base md:text-lg leading-relaxed"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.p variants={fadeUp}>
                Mary&apos;s career began where child protection work is hardest — in the field. As a Social Worker and Child Protection Officer, she coordinated emergency response across crisis-affected regions of Kenya, traced families, and helped reintegrate children into safe environments, while also placing children in registered places of safety when reintegration wasn&apos;t yet possible. That direct experience, working alongside government bodies through Area Advisory Councils, gave her an understanding of the care system that few executives possess.
              </motion.p>
              <motion.p variants={fadeUp}>
                From there, her career moved deliberately toward systems-level impact. She stepped into departmental leadership within Kenya&apos;s TVET sector, designing competency-based curricula and supervising a team of trainers, before taking on the role of Country Director for an organization operating 59 partner children&apos;s homes across the country. In that role, she became a core technical stakeholder in Kenya&apos;s National Care Reform, working directly with the National Council for Children&apos;s Services and the Department of Children&apos;s Services to validate alternative care and transition guidelines — while also pioneering a Life Readiness and Aftercare framework to prepare youth aging out of institutional care for independent life.
              </motion.p>

              <motion.div className="relative my-10 pl-6 border-l-4 border-brand-orange" variants={fadeUp}>
                <Quote className="absolute -top-3 -left-4 w-7 h-7 text-brand-orange/30 -z-0" strokeWidth={1.5} />
                <p className="relative z-10 font-heading text-brand-blue text-lg md:text-xl font-semibold leading-snug italic">
                  Policy and practice have never been separate. Each informs the other.
                </p>
              </motion.div>

              <motion.p variants={fadeUp}>
                Today, alongside her executive role, she continues to train — currently as a Senior Vocational and Technical Trainer — because for Mary, policy and practice have never been separate. Each informs the other.
              </motion.p>
            </motion.div>

            {/* Image Column - Geometric Portrait */}
            <motion.div 
              className="lg:col-span-2 relative hidden lg:block"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.2 }}
            >
              {/* Geometric bg shapes */}
              <div className="absolute -top-8 -right-8 w-full h-[80%] rounded-2xl bg-brand-blue/[0.04] -z-10" />
              <div className="absolute -bottom-4 -left-4 w-2/3 h-2/3 rounded-full bg-brand-orange/[0.06] -z-10" />
              
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/images/image8.png"
                  alt="Mary Wambui Kamau"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 40vw"
                  priority
                />
              </div>

              {/* Floating accent badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 z-20 bg-white rounded-xl shadow-lg px-4 py-3 border border-brand-slate/10"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <p className="font-heading text-brand-blue text-xl font-bold leading-none">12+</p>
                <p className="font-body text-brand-slate text-[10px] mt-0.5">Years in the field</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          3. LEADERSHIP PROFILE + IMAGE
          ───────────────────────────────────── */}
      <section className="relative bg-brand-blue text-brand-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="absolute top-0 left-0 right-0 translate-y-[-99%]">
          <svg viewBox="0 0 1440 50" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50V25C360 50 720 10 1080 30C1260 40 1380 45 1440 35V50H0Z" fill="var(--color-brand-blue, #1e3a5f)" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Stats & Text */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <div className="inline-flex items-center gap-2 mb-6">
                <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">Leadership</span>
              </div>

              <motion.h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight mb-10" variants={fadeUp}>
                A leader built from the ground up
              </motion.h2>

              <div className="grid grid-cols-2 gap-6 pb-10 mb-10 border-b border-brand-white/15">
                {leadershipStats.map((stat) => (
                  <motion.div key={stat.label} variants={fadeUp}>
                    <p className="font-heading text-3xl md:text-4xl font-bold text-brand-orange leading-none">{stat.number}</p>
                    <p className="font-body text-sm text-brand-white/50 mt-2">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-6 font-body text-brand-white/80 leading-relaxed">
                <motion.p variants={fadeUp}>
                  Mary&apos;s leadership shows up first as operational discipline: directing a 59-site network on a defined budget, maintaining GDPR-compliant reporting, and sitting on safety-compliance committees are not symbolic responsibilities — they are the daily mechanics of running an accountable institution. That operational rigor is paired with people leadership: she has supervised and mentored 15+ trainers, and designed and delivered training for over 2,500 professionals across the care sector.
                </motion.p>
                <motion.p variants={fadeUp}>
                  Her financial stewardship — management of a CAD $420,000 (~$310,000 USD) annual impact budget — sits alongside a track record of resource mobilization, having brokered partnerships with organizations including Inchcape, Computer Pride, GBIACK, and Maji Safi to secure resources, internships, and training slots for youth. On the policy side, her standing as a core technical stakeholder with the NCCS and DCS demonstrates a level of government trust typically reserved for far more senior officials.
                </motion.p>
              </div>
            </motion.div>

            {/* Right: Image */}
            <motion.div 
              className="relative hidden lg:block"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.3 }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <Image
                  src="/images/image7.png"
                  alt="Mary in a leadership capacity"
                  fill
                  className="object-cover object-center"
                  sizes="50vw"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-brand-orange/20 rotate-12 rounded-md -z-0" aria-hidden="true" />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 translate-y-[99%]">
          <svg viewBox="0 0 1440 50" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0V25C360 0 720 40 1080 20C1260 10 1380 5 1440 15V0H0Z" fill="var(--color-brand-blue, #1e3a5f)" />
          </svg>
        </div>
      </section>

      {/* ─────────────────────────────────────
          4. CAREER TIMELINE
          ───────────────────────────────────── */}
      <section className="relative bg-brand-tint">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #1e3a5f 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div className="text-center max-w-2xl mx-auto mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <div className="inline-flex items-center gap-2 mb-4 justify-center">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">Career Journey</span>
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            </div>
            <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight" variants={fadeUp}>
              From the field to the policy table
            </motion.h2>
          </motion.div>

          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
            {timeline.map((item, i) => (
              <motion.div
                key={item.role}
                className="group bg-white rounded-lg shadow-sm border border-brand-slate/10 overflow-hidden hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                variants={fadeUp}
              >
                <div className={`${timelineBadges[i]} px-5 py-5 flex items-start justify-between`}>
                  <span className="font-heading text-white text-4xl font-bold leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <Briefcase className="w-7 h-7 text-white/80 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <div className="px-5 py-5">
                  <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-brand-orange/70">{item.year}</span>
                  <h3 className="font-heading text-brand-blue text-base font-semibold mt-1.5 mb-1 leading-snug">{item.role}</h3>
                  <p className="font-body text-brand-slate text-xs leading-relaxed mb-2">{item.org}</p>
                  <p className="font-body text-brand-slate/70 text-xs leading-relaxed">{item.note}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          5. CREDENTIALS
          ───────────────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div className="text-center max-w-2xl mx-auto mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <div className="inline-flex items-center gap-2 mb-4 justify-center">
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">Credentials</span>
              <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            </div>
            <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight" variants={fadeUp}>
              Academic &amp; professional grounding
            </motion.h2>
          </motion.div>

          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
            {credentials.map((cred) => {
              const Icon = cred.icon;
              return (
                <motion.div
                  key={cred.step}
                  className="group bg-white rounded-lg shadow-sm border border-brand-slate/10 overflow-hidden hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
                  variants={fadeUp}
                >
                  <div className={`${cred.badge} px-5 py-5 flex items-start justify-between`}>
                    <span className="font-heading text-white text-4xl font-bold leading-none">{cred.step}</span>
                    <Icon className={`w-7 h-7 text-white/80 ${cred.iconColor} group-hover:text-white transition-colors duration-300`} strokeWidth={1.5} />
                  </div>
                  <div className="px-5 py-6">
                    <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-brand-orange/70">{cred.tag}</span>
                    <h3 className="font-heading text-brand-blue text-base font-semibold mt-1.5 mb-1 leading-snug">{cred.title}</h3>
                    <p className="font-body text-brand-slate text-xs leading-relaxed">{cred.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          6. CTA
          ───────────────────────────────────── */}
      <section className="relative bg-brand-tint overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #1e3a5f 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="absolute top-0 left-0 right-0 translate-y-[-99%]">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full block" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40V20C360 40 720 0 1080 20C1260 30 1380 35 1440 25V40H0Z" fill="var(--color-brand-tint, #F0F4F8)" />
          </svg>
        </div>

        <motion.div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <div className="inline-flex items-center gap-2 mb-6 justify-center">
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">Connect</span>
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          </div>

          <motion.h2 className="font-heading text-brand-blue text-3xl md:text-4xl font-semibold tracking-tight mb-4" variants={fadeUp}>
            Let&apos;s discuss how her experience can serve your work.
          </motion.h2>
          
          <motion.p className="font-body text-brand-slate text-base mb-8 max-w-lg mx-auto" variants={fadeUp}>
            Whether it&apos;s child protection systems, care reform, or vocational education — Mary brings over a decade of field-tested, policy-level expertise.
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