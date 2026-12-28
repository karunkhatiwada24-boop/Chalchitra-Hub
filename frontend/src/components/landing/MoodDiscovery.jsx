import { useState } from "react";
import { ArrowRight, Smile, CloudRain, Heart, Ghost, Flame, Brain, Sparkles, Wind } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import { MOODS } from "../../data/landingData";

const moodIcons = {
  happy: Smile,
  emotional: CloudRain,
  romantic: Heart,
  scary: Ghost,
  excited: Flame,
  thoughtful: Brain,
  "mind-blowing": Sparkles,
  relaxing: Wind,
};

export default function MoodDiscovery() {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <section id="moods" className="scroll-mt-24 py-6 sm:py-10">
      <Container>
        <div className="rounded-[16px] border border-white/[0.07] bg-surface/70 px-5 py-12 text-center sm:px-10 sm:py-14">
          <p className="text-[10px] font-semibold tracking-[2.2px] text-eyebrow uppercase">
            A Movie For Every Version Of You
          </p>
          <h2 className="mt-3 text-[28px] font-bold tracking-[-0.7px] text-white sm:text-[34px]">
            What are you feeling today<span className="text-accent">?</span>
          </h2>
          <p className="mt-2 text-sm text-muted">
            Tell us your mood. We&apos;ll find the movie.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {MOODS.map((mood) => {
              const isSelected = selectedMood === mood.id;
              const MoodIcon = moodIcons[mood.id];
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() =>
                    setSelectedMood((prev) => (prev === mood.id ? null : mood.id))
                  }
                  style={{ backgroundImage: mood.gradient }}
                  className={`flex cursor-pointer flex-col items-center rounded-[10px] border px-3 py-5 text-center transition-all duration-150 hover:-translate-y-0.5 ${
                    isSelected
                      ? "border-accent ring-1 ring-accent/50"
                      : "border-white/[0.06] hover:border-white/20"
                  }`}
                >
                  <MoodIcon
                    size={28}
                    strokeWidth={1.8}
                    color={mood.color}
                    aria-hidden="true"
                  />
                  <span className="mt-3 text-[13px] font-semibold text-white">
                    {mood.name}
                  </span>
                  <span className="mt-1 text-[11px] leading-snug text-muted">
                    {mood.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center gap-2">
            {selectedMood && (
              <p className="text-xs text-accent-soft">
                Selected mood:{" "}
                <span className="font-semibold text-white">
                  {MOODS.find((m) => m.id === selectedMood)?.name}
                </span>{" "}
                — explore movies for this mood.
              </p>
            )}
            <Link
              to={selectedMood ? "/catalog?source=tmdb&mood=" + selectedMood : "/catalog?source=tmdb"}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/90 transition-colors hover:text-accent"
            >
              Explore by Mood
              <ArrowRight size={14} className="text-accent" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
