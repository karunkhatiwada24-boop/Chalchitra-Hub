export default function Input({ label, id, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-[13px] font-medium text-white/90">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`w-full rounded-[8px] border bg-input px-3.5 py-3 text-[13px] text-white outline-none transition-colors placeholder:text-subtle focus:border-accent ${
          error ? "border-error" : "border-white/10 hover:border-white/20"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}
