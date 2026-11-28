export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex items-center gap-3 text-slate">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-gold border-t-navy" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
