"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/impact", label: "Impact & Work" },
  { href: "/gallery", label: "Gallery & Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-white/95 backdrop-blur-md shadow-sm">
      {/* Top accent line */}
      <motion.div 
        className="h-[3px] w-full bg-gradient-to-r from-brand-blue via-brand-orange to-brand-blue-light origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.1 }}
      />

      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo / Name */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" as const, delay: 0.2 }}
        >
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 bg-brand-orange rounded-lg flex items-center justify-center text-white font-heading font-bold text-sm shadow-sm group-hover:bg-brand-blue transition-colors duration-300">
              M
            </span>
            <span className="font-heading text-brand-blue text-base font-semibold tracking-tight hidden sm:block">
              Mary Wambui Kamau
            </span>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <motion.ul 
          className="hidden md:flex items-center gap-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" as const, delay: 0.3 }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative font-body text-brand-blue text-sm px-4 py-2 rounded-lg hover:bg-brand-tint transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-orange group-hover:w-5 transition-all duration-300 ease-out" />
              </Link>
            </li>
          ))}
        </motion.ul>

        {/* Desktop CTA */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" as const, delay: 0.4 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-blue text-white px-5 py-2.5 rounded-full font-body text-sm font-medium hover:bg-brand-orange transition-colors duration-300 shadow-sm"
          >
            Get in touch
          </Link>
        </motion.div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-brand-tint transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`block h-[2px] w-full bg-brand-blue rounded-full transition-all duration-300 origin-center ${
                open ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-brand-blue rounded-full transition-all duration-300 ${
                open ? "opacity-0 scale-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-brand-blue rounded-full transition-all duration-300 origin-center ${
                open ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu - Upgraded with AnimatePresence */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="overflow-hidden md:hidden border-t border-brand-slate/10 bg-white"
          >
            <div className="px-6 pb-6 pt-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-body text-brand-blue text-sm py-2.5 px-3 rounded-lg hover:bg-brand-tint transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div 
                className="pt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center bg-brand-orange text-white px-5 py-3 rounded-full font-body text-sm font-medium shadow-sm"
                >
                  Get in touch
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}