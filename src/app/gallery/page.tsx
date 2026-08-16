"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Award,
  Image as ImageIcon,
  Play,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileBadge,
  Download,
} from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS — matches site-wide system
   ═══════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

/* ═══════════════════════════════════════════
   PLACEHOLDER DATA — replace with real content
   ═══════════════════════════════════════════ */

const publications = [
  {
    title: "Reimagining Alternative Care: A Field Perspective on Kenya's Care Reform",
    description:
      "A reflection on what national care reform means in practice — drawn from over a decade of frontline and institutional experience.",
    image: "/images/image1.png",
    link: "#",
  },
  {
    title: "Life Readiness: Preparing Youth for Independence Beyond Institutional Care",
    description:
      "An examination of the gaps in youth transition planning, and a framework for closing them.",
    image: "/images/image2.png",
    link: "#",
  },
  {
    title: "Bridging Policy and Practice in Technical Vocational Education",
    description:
      "How competency-based training can be designed to serve both institutional standards and real student outcomes.",
    image: "/images/image3.png",
    link: "#",
  },
];

const conferenceInfo = {
  title: "The Joint Conference on Social Work, Education, and Social Development",
  location: "Nairobi, Kenya",
  date: "June 26–29, 2026",
  role: "Delegate & Participant",
  description:
    "A global gathering of social work, education, and development practitioners exploring how policy, training, and frontline practice can better serve vulnerable communities. Mary joined as a delegate, engaging with peers and institutions shaping the future of child protection and social development work worldwide.",
};

// Event photos only — the certificate is handled separately as a document below
const conferenceImages = [
  "/images/conf5.png",
  "/images/conf6.png",
  "/images/conf7.png",
  "/images/conf1.png",
  "/images/conf2.png",
  "/images/conf3.png",
];

// The certificate itself — a document (PDF or scanned file), not a photo
const conferenceCertificate = {
  fileName: "SWSD 2026 — Certificate of Participation",
  fileUrl: "/Docs/2026 SWSD Certificate of Attendance.pdf",
};

// Placeholder set — replace with the real 20+ photos as she shares them
const galleryPhotos = [
  { image: "/images/image1.png", caption: "Facilitating a training session" },
  { image: "/images/image2.png", caption: "Community engagement visit" },
  { image: "/images/image3.png", caption: "Departmental leadership meeting" },
  { image: "/images/image5.png", caption: "Field visit to a partner site" },
  { image: "/images/conf8.png", caption: "Discussion session" },
  { image: "/images/conf7.png", caption: "Conference opening" },
  { image: "/images/conf6.png", caption: "With fellow delegates" },
  { image: "/images/conf4.png", caption: "At the podium" },
  { image: "/images/conf1.png", caption: "With fellow delegates" },
  { image: "/images/conf2.png", caption: "Stakeholder engagement" },
  { image: "/images/conf3.png", caption: "Panel discussion" },
  { image: "/images/conf5.png", caption: "Closing ceremony" },
  { image: "/images/image6.png", caption: "Community engagement session" },
  { image: "/images/image7.png", caption: "Delegating responsibilities" },
  { image: "/images/image8.png", caption: "Discussion session" },
  { image: "/images/image9.png", caption: "Conversations on the sidelines" },
];

const galleryVideos = [
  {
    thumbnail: "/images/graduation.png",
    title: "Computer Pride & Lift the Children Graduation Ceremony for Youths who learn Software Development",
    description:
      "Celebrating the youth who completed software development training through the Computer Pride partnership — a milestone in turning vocational skills into real career pathways.",
    driveLink: "https://drive.google.com/file/d/1Y2zadi4wk5Bh426vDj5J0-1VVI_R5vtR/view?usp=drive_link",
  },
  {
    thumbnail: "/images/iron.png",
    title: "Iron Sheet Project — Lift the Children",
    description:
      "A community resource project providing iron sheets to families and institutions under Lift the Children's operational support work.",
    driveLink: "https://drive.google.com/file/d/1BvwG2pbguz3NQnA01MnAZp65lQwupjAL/view?usp=drive_link",
  },
  {
    thumbnail: "/images/image2.png",
    title: "Lift the Children CWP Training",
    description:
      "A capacity-building session for Child Welfare Practitioners, part of ongoing efforts to raise the standard of care across partner institutions.",
    driveLink: "https://drive.google.com/file/d/1kQOj99YtLO1QWEcsKQYeAg0-dpH0jHjF/view?usp=drive_link",
  },
  {
    thumbnail: "/images/media.png",
    title: "NCCS Training Media Coverage",
    description:
      "Media coverage from a training session held in collaboration with the National Council for Children's Services (NCCS).",
    driveLink: "https://drive.google.com/file/d/1dGLqZKdjtZkY35pXm3w3cN0Ho9SeZE9G/view?usp=drive_link",
  },
];

/* ═══════════════════════════════════════════
   LIGHTBOX
   ═══════════════════════════════════════════ */

function Lightbox({
  images,
  index,
  onClose,
  onNext,
  onPrev,
}: {
  images: { image: string; caption: string }[];
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  const current = images[index];

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-brand-blue/95 backdrop-blur-sm flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
        aria-label="Close"
      >
        <X size={28} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft size={22} />
      </button>

      <motion.div
        key={index}
        className="relative w-full max-w-3xl aspect-[4/3]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={current.image}
          alt={current.caption}
          fill
          className="object-contain rounded-lg"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </motion.div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Next"
      >
        <ChevronRight size={22} />
      </button>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-body text-white/70 text-sm text-center px-4">
        {current.caption} — {index + 1} / {images.length}
      </p>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [confIndex, setConfIndex] = useState(0);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryPhotos.length)),
    []
  );
  const prevImage = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length
      ),
    []
  );

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute top-16 right-10 w-24 h-24 border-2 border-brand-orange/15 rotate-12 rounded-2xl hidden lg:block" aria-hidden="true" />
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-brand-blue/[0.06] rounded-full hidden lg:block" aria-hidden="true" />

        <motion.div
          className="relative max-w-3xl mx-auto px-6 pt-20 pb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={staggerContainer}
          suppressHydrationWarning
        >
          <div className="inline-flex items-center gap-2 mb-6 justify-center">
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
              Gallery &amp; Events
            </span>
            <motion.span className="w-8 h-[2px] bg-brand-orange block" variants={fadeIn} />
          </div>

          <motion.h1
            className="font-heading text-brand-blue text-4xl md:text-5xl font-bold leading-tight"
            variants={fadeUp}
          >
            Moments &amp;{" "}
            <span className="relative inline-block text-brand-orange">
              milestones
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                <path d="M2 8C40 2 80 3 100 6C120 9 160 4 198 8" stroke="#E8722C" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            className="font-body text-brand-slate text-lg mt-6 max-w-xl mx-auto"
            variants={fadeUp}
          >
            A look at the work published, the rooms she&apos;s been in, and
            the people and places behind the numbers.
          </motion.p>
        </motion.div>
      </section>

      {/* ── Publications ── */}
      <section className="bg-brand-tint">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            suppressHydrationWarning
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <FileText size={16} className="text-brand-orange" />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                Publications
              </span>
            </div>
            <motion.h2 className="font-heading text-brand-blue text-3xl font-bold mb-10" variants={fadeUp}>
              Writing on care, policy & education
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            suppressHydrationWarning
          >
            {publications.map((pub) => (
              <motion.div
                key={pub.title}
                className="group bg-white rounded-2xl shadow-sm border border-brand-slate/10 overflow-hidden hover:shadow-md hover:border-brand-orange/30 transition-all duration-300 flex flex-col"
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <div className="relative aspect-[4/3] w-full bg-brand-tint overflow-hidden">
                  <Image
                    src={pub.image}
                    alt={pub.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading text-brand-blue text-base font-bold leading-snug mb-2">
                    {pub.title}
                  </h3>
                  <p className="font-body text-brand-slate text-sm leading-relaxed mb-5 flex-1">
                    {pub.description}
                  </p>
                  <Link
                    href={pub.link}
                    className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-orange hover:text-brand-blue transition-colors duration-200"
                  >
                    Read the publication
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Conference: photos carousel + description + separate certificate document ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          suppressHydrationWarning
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Award size={16} className="text-brand-orange" />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
              Conferences &amp; Recognition
            </span>
          </div>
          <motion.h2 className="font-heading text-brand-blue text-3xl font-bold mb-10" variants={fadeUp}>
            Rooms she&apos;s been in
          </motion.h2>
        </motion.div>

        <motion.div
          className="bg-white rounded-3xl border border-brand-slate/10 shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          suppressHydrationWarning
        >
          <div className="grid md:grid-cols-[1fr_1.2fr]">
            {/* Event photo carousel */}
            <div className="relative bg-brand-tint p-8 flex items-center justify-center">
              <div className="relative w-full max-w-[280px] aspect-[4/3] rotate-[-2deg] shadow-xl rounded-lg overflow-hidden border-4 border-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={confIndex}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={conferenceImages[confIndex]}
                      alt={conferenceInfo.title}
                      fill
                      className="object-cover"
                      sizes="280px"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {conferenceImages.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setConfIndex((i) => (i - 1 + conferenceImages.length) % conferenceImages.length)
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-brand-blue hover:text-brand-orange transition-colors"
                    aria-label="Previous image"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    onClick={() => setConfIndex((i) => (i + 1) % conferenceImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-brand-blue hover:text-brand-orange transition-colors"
                    aria-label="Next image"
                  >
                    <ArrowRight size={16} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {conferenceImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setConfIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          i === confIndex ? "bg-brand-orange" : "bg-brand-blue/20"
                        }`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Details + description */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <span className="inline-block w-fit font-body text-xs font-semibold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full mb-4">
                {conferenceInfo.role}
              </span>
              <h3 className="font-heading text-brand-blue text-xl md:text-2xl font-bold leading-snug mb-3">
                {conferenceInfo.title}
              </h3>
              <p className="font-body text-brand-slate text-sm leading-relaxed mb-5">
                {conferenceInfo.description}
              </p>
              <div className="flex flex-col gap-2 font-body text-brand-slate text-sm">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-brand-orange" />
                  {conferenceInfo.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar size={15} className="text-brand-orange" />
                  {conferenceInfo.date}
                </span>
              </div>
            </div>
          </div>

          {/* Certificate — treated as a document, not a photo */}
          <div className="border-t border-brand-slate/10 bg-brand-tint/50 px-8 md:px-10 py-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-brand-blue flex items-center justify-center shrink-0">
                <FileBadge size={20} className="text-white" />
              </div>
              <div>
                <p className="font-heading text-brand-blue text-sm font-bold">
                  {conferenceCertificate.fileName}
                </p>
                <p className="font-body text-brand-slate text-xs">Certificate document</p>
              </div>
            </div>
            <Link
              href={conferenceCertificate.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-orange text-white font-body text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-brand-blue transition-colors duration-300"
            >
              <Download size={14} />
              View certificate
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Gallery: Photos — grid preview + lightbox for full set ── */}
      <section className="bg-brand-tint">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            suppressHydrationWarning
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <ImageIcon size={16} className="text-brand-orange" />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                  Gallery
                </span>
              </div>
              <motion.h2 className="font-heading text-brand-blue text-3xl font-bold" variants={fadeUp}>
                In the field
              </motion.h2>
            </div>
            <motion.p className="font-body text-brand-slate text-sm" variants={fadeUp}>
              {galleryPhotos.length} photos — click any to view full size
            </motion.p>
          </motion.div>

          {/* Polaroid-style tilted photo grid — click opens lightbox */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            suppressHydrationWarning
          >
            {galleryPhotos.map((photo, i) => (
              <motion.button
                key={`${photo.caption}-${i}`}
                onClick={() => openLightbox(i)}
                className={`group text-left bg-white p-3 pb-8 rounded-lg shadow-md hover:shadow-xl hover:z-10 transition-all duration-300 ${
                  i % 2 === 0 ? "rotate-[-2deg] hover:rotate-0" : "rotate-[2deg] hover:rotate-0"
                }`}
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="relative aspect-square w-full bg-brand-tint overflow-hidden rounded-sm">
                  <Image
                    src={photo.image}
                    alt={photo.caption}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 45vw, 22vw"
                  />
                  <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/20 transition-colors duration-300 flex items-center justify-center">
                    <Expand
                      size={20}
                      className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
                <p className="font-heading text-brand-blue text-xs text-center mt-3 leading-snug">
                  {photo.caption}
                </p>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Gallery: Videos — 2x2 grid for 4 videos ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          suppressHydrationWarning
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Play size={16} className="text-brand-orange" />
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
              Video
            </span>
          </div>
          <motion.h2 className="font-heading text-brand-blue text-3xl font-bold mb-10" variants={fadeUp}>
            Watch &amp; listen
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          suppressHydrationWarning
        >
          {galleryVideos.map((video) => (
            <motion.div
              key={video.title}
              className="group bg-white rounded-2xl shadow-sm border border-brand-slate/10 overflow-hidden hover:shadow-md hover:border-brand-orange/30 transition-all duration-300"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="relative aspect-video w-full bg-brand-blue/10 overflow-hidden">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-brand-blue/20 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Play size={22} className="text-brand-orange ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-brand-blue text-base font-bold mb-2">{video.title}</h3>
                <p className="font-body text-brand-slate text-sm leading-relaxed mb-5">
                  {video.description}
                </p>
                <Link
                  href={video.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-orange hover:text-brand-blue transition-colors duration-200"
                >
                  Watch on Drive
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Lightbox overlay ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={galleryPhotos}
            index={lightboxIndex}
            onClose={closeLightbox}
            onNext={nextImage}
            onPrev={prevImage}
          />
        )}
      </AnimatePresence>
    </main>
  );
}