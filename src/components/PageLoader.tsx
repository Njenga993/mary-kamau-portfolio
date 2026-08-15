"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-brand-white flex flex-col items-center justify-center gap-6 transition-opacity duration-500">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-brand-blue/10" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-orange animate-spin" />
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-brand-orange" />
      </div>
      <p className="font-heading text-brand-blue text-sm tracking-wide">
        Loading&hellip;
      </p>
    </div>
  );
}