export default function ChartCard({
  title,
  subtitle,
  children,
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div>
        <h3 className="font-bold text-charcoal">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-slate">{subtitle}</p>}
      </div>

      <div className="mt-5 min-h-56 rounded-xl bg-ivory p-4">
        {children ?? (
          <div className="grid h-full min-h-48 place-items-center text-sm text-slate">
            Chart goes here
          </div>
        )}
      </div>
    </div>
  );
}
