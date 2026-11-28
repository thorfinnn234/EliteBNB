export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  onClick,
  className = "",
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "bg-navy text-white hover:bg-[#1E3A8A] focus:ring-navy",
    secondary:
      "bg-gold text-navy hover:bg-[#C39722] focus:ring-gold",
    outline:
      "border border-navy bg-white text-navy hover:bg-[#F8FAFC] focus:ring-navy",
    ghost:
      "bg-transparent text-navy hover:bg-navy/5 focus:ring-navy",
    danger:
      "bg-danger text-white hover:bg-danger-hover focus:ring-danger",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
    >
      {children}
    </button>
  );
}
