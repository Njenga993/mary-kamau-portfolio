"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin} from "lucide-react"; // Fixed: Added Linkedin icon

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Mary" },
  { href: "/impact", label: "Impact & Work" },
  { href: "/gallery", label: "Gallery & Events" },
  { href: "/contact", label: "Contact" },
];

const expertiseLinks = [
  "Child Protection Systems",
  "National Policy Reform",
  "Youth Transition",
  "Vocational Education",
];

  const portfolioUrl = "https://njenga993.github.io/kspace/";

// Reusing the same animation variants from the About page for consistency
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" as const } 
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-blue text-brand-white overflow-hidden">
      {/* Dot texture matching other sections */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top wave transition from content above */}
      <div className="absolute top-0 left-0 right-0 translate-y-[-99%]">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 60V30C360 60 720 0 1080 30C1260 45 1380 50 1440 40V60H0Z"
            fill="var(--color-brand-blue, #1e3a5f)"
          />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-10">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {/* Column 1: Brand & Location */}
          <motion.div className="sm:col-span-2 lg:col-span-1" variants={fadeUp}>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-9 h-9 bg-brand-orange rounded-lg flex items-center justify-center text-white font-heading font-bold text-sm">
                M
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight">
                Mary W. Kamau
              </span>
            </div>
            <p className="font-body text-sm text-brand-white/60 leading-relaxed mb-6 max-w-xs">
              Child protection and education systems leader building pathways
              to independence for Kenya&apos;s vulnerable youth.
            </p>
            <div className="flex items-center gap-2 text-brand-white/50 font-body text-xs">
              <MapPin className="w-4 h-4 text-brand-orange/80" strokeWidth={1.5} />
              Nairobi, Kenya
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-5 block">
              Navigate
            </span>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-brand-white/60 hover:text-brand-orange transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Expertise Snapshot */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-5 block">
              Expertise
            </span>
            <ul className="space-y-3">
              {expertiseLinks.map((item) => (
                <li
                  key={item}
                  className="font-body text-sm text-brand-white/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Connect */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-5 block">
              Connect
            </span>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:marykamau27@gmail.com"
                  className="group flex items-center gap-3 font-body text-sm text-brand-white/60 hover:text-brand-orange transition-colors duration-200"
                >
                  <span className="w-8 h-8 rounded-full bg-brand-white/10 flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                    <Mail className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  Email
                </a>
              </li>
                            <li>
                <a
                  href="https://linkedin.com/in/mary-kamau-ma-8b1ba191/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-body text-sm text-brand-white/60 hover:text-brand-orange transition-colors duration-200"
                >
                  <span className="w-8 h-8 rounded-full bg-brand-white/10 flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                    {/* LinkedIn SVG Icon */}
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </span>
                  LinkedIn
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-brand-white/10 mt-10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-brand-white/40">
            © {year} Mary Wambui Kamau. All rights reserved.
          </p>
          <p className="mt-2 text-xs" style={{ color: "#F5F5DC" }}>
            Designed and built with care in Kenya | Powered by{" "}
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 underline"
              style={{ color: "#DAA520" }}
            >
              K-Space
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}