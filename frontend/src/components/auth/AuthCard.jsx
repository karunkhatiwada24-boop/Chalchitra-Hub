import { Clapperboard } from "lucide-react";

export default function AuthCard({
  heroTitle = "Welcome back to Chalchitra Hub.",
  heroSubtitle = "Your next movie is waiting.",
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="grid min-h-[calc(100vh-145px)] lg:grid-cols-2">
      {/* Left cinematic panel */}
      <div
        className="relative hidden flex-col justify-end overflow-hidden border-r border-white/[0.07] p-12 lg:flex"
        style={{
          backgroundImage:
            "radial-gradient(circle at 60% 35%, rgba(217, 179, 130, 0.25), transparent 50%), linear-gradient(155deg, #0b0b0f 5%, #1d222e 50%, #3d332a 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent"
        />

        <div className="relative z-10 max-w-md">
          <p className="text-[10px] font-semibold tracking-[2.2px] text-eyebrow uppercase">
            Every Feeling Has A Film
          </p>
          <h2 className="mt-3 text-[40px] leading-[1.12] font-bold tracking-[-1.2px] text-white">
            {heroTitle}
          </h2>
          <p className="mt-3 text-base text-muted">{heroSubtitle}</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center bg-background px-6 py-12 sm:px-12">
        <div className="w-full max-w-[420px]">
          <Clapperboard size={28} className="text-accent" strokeWidth={2} />
          <h1 className="mt-5 text-[28px] font-bold tracking-[-0.7px] text-white sm:text-[32px]">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-muted">{subtitle}</p>

          <div className="mt-7">{children}</div>

          {footer && (
            <div className="mt-6 text-center text-[13px] text-muted">{footer}</div>
          )}
        </div>
      </div>
    </div>
  );
}
