export default function Alert({ type = "info", title, children }) {
  const styles = {
    info: "border-navy/20 bg-navy/5 text-navy",
    success: "border-[#16A34A]/20 bg-[#16A34A]/5 text-success",
    error: "border-danger/20 bg-danger/5 text-error",
    warning: "border-gold/30 bg-gold/10 text-[#7A5A00]",
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[type] ?? styles.info}`}>
      {title && <p className="font-semibold">{title}</p>}
      <div className="mt-1 text-sm">{children}</div>
    </div>
  );
}
