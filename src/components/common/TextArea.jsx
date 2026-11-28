export default function TextArea({
  label,
  error,
  rows = 5,
  className = "",
  id,
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">
          {label}
        </label>
      )}

      <textarea
        id={inputId}
        rows={rows}
        {...props}
        className={`w-full resize-y rounded-xl border bg-white px-4 py-3 outline-none transition ${
          error
            ? "border-danger"
            : "border-[#E5E7EB] focus:border-navy focus:ring-2 focus:ring-navy/10"
        } ${className}`}
      />

      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}
