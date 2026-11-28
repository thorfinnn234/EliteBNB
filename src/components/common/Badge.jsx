export default function Badge({ children, tone = "navy", className = "" }) {
  const tones = {
    navy: "bg-navy/10 text-navy",
    gold: "bg-gold/15 text-gold-deep",
    success: "bg-[#16A34A]/10 text-[#16A34A]",
    error: "bg-danger/10 text-danger",
    neutral: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone] ?? tones.navy} ${className}`}
    >
      {children}
    </span>
  );
}
