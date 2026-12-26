export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1920px] px-[5.5%] ${className}`}>
      {children}
    </div>
  );
}
