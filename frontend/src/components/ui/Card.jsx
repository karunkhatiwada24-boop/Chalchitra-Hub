export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-[12px] border border-white/[0.07] bg-surface p-6 ${className}`}
    >
      {children}
    </div>
  );
}
