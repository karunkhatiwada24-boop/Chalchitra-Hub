import { Clapperboard } from "lucide-react";

export default function BrandLogo({ iconSize = 24, textClass = "text-lg" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-semibold tracking-tight text-white ${textClass}`}>
      <Clapperboard size={iconSize} className="text-accent shrink-0" strokeWidth={2} />
      <span>
        Chalchitra <span className="font-normal text-white/90">Hub</span>
        <span className="text-accent">.</span>
      </span>
    </span>
  );
}
