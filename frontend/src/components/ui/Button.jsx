const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover shadow-sm",
  secondary:
    "bg-white/[0.03] border border-white/20 text-white hover:bg-white/[0.08] hover:border-white/35",
  ghost:
    "text-white/85 hover:text-white hover:bg-white/[0.06]",
  danger:
    "bg-danger text-white hover:brightness-110",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const Tag = as;
  return (
    <Tag
      className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-[8px] px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
