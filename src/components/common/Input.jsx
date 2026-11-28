export default function Input({
  label,
  error,
  className = "",
  id,
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-semibold text-charcoal"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-charcoal outline-none transition placeholder:text-[#94A3B8] ${
          error
            ? "border-danger focus:ring-2 focus:ring-danger/20"
            : "border-[#E5E7EB] focus:border-navy focus:ring-2 focus:ring-navy/10"
        } ${className}`}
      />

      {error && (
        <p className="mt-1.5 text-sm text-danger">{error}</p>
      )}
    </div>
  );
}
