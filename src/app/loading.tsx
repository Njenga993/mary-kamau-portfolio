export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-brand-white flex flex-col items-center justify-center gap-6">
      {/* Spinning ring with dot accents, echoes the hero's floating-dot motif */}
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