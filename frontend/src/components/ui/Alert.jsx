const styles = {
  error: "border-error/30 bg-error/10 text-error",
  success: "border-success/30 bg-success/10 text-success",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div
      role="alert"
      className={`rounded-[8px] border px-4 py-3 text-[13px] ${styles[type]}`}
    >
      {children}
    </div>
  );
}
