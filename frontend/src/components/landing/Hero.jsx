import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Play, Plus, Star } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { HERO_SLIDES } from "../../data/landingData";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [savedIds, setSavedIds] = useState([]);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const slide = HERO_SLIDES[activeIndex];
  const isSaved = savedIds.includes(slide.id);

  function toggleWatchlist() {
    setSavedIds((prev) =>
      prev.includes(slide.id)
        ? prev.filter((id) => id !== slide.id)
        : [...prev, slide.id],
    );
  }

  return (
    <section
      id="top"
      className="relative min-h-[540px] overflow-hidden border-b border-white/[0.07] sm:min-h-[570px]"
      style={{ backgroundImage: slide.gradient }}
    >
      {/* Atmospheric cinema grid / light overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40"
      />

      {/* Subtle film-frame decoration on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[8%] hidden h-[360px] w-[260px] rounded-[14px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-xs lg:flex lg:flex-col lg:justify-between"
      >
        <span className="text-[10px] font-semibold tracking-[2px] text-white/45 uppercase">
          Spotlight Reel
        </span>
        <div className="space-y-2">
          <p className="font-display-hero text-4xl text-white/25">{slide.title}</p>
          <p className="text-xs text-white/50">{slide.moodTagline}</p>
        </div>
      </div>

      <Container className="relative flex min-h-[540px] flex-col justify-between py-12 sm:min-h-[570px] sm:py-16">
        <div className="max-w-xl pt-4">
          <p className="eyebrow">{slide.eyebrow}</p>

          <h1 className="font-display-hero mt-4 text-[57px] text-white uppercase sm:text-[72px] lg:text-[88px]">
            {slide.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px] text-muted">
            <span>{slide.year}</span>
            <span>&middot;</span>
            <span>{slide.genres}</span>
            <span>&middot;</span>
            <span>{slide.duration}</span>
            <span className="rounded border border-white/20 px-1.5 py-0.5 text-[11px] font-medium text-white/80">
              {slide.ratingLabel}
            </span>
          </div>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/85 sm:text-base">
            {slide.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              {slide.score}
              <span className="font-normal text-muted">/10</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-muted">{slide.moodTagline}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button onClick={() => setTrailerOpen(true)}>
              <Play size={14} className="fill-current" />
              Watch Trailer
            </Button>
            <Button variant="secondary" onClick={toggleWatchlist}>
              {isSaved ? <Check size={15} /> : <Plus size={15} />}
              {isSaved ? "Added to Watchlist" : "Add to Watchlist"}
            </Button>
          </div>

          <div className="mt-4">
            <a
              href="#featured"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-white"
            >
              Explore the movie
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5 text-[11px] tracking-[1.8px] text-subtle uppercase">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white">
              0{activeIndex + 1}
            </span>
            <span className="inline-block h-px w-8 bg-white/25" />
            <span>0{HERO_SLIDES.length}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">{slide.directorLine}</span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Spotlight slides">
              {HERO_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-5 bg-accent"
                      : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>

      {trailerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${slide.title} trailer preview`}
        >
          <div className="w-full max-w-lg rounded-[12px] border border-white/15 bg-surface p-6">
            <p className="eyebrow">Trailer Preview</p>
            <h2 className="mt-3 text-xl font-semibold text-white">
              {slide.title} ({slide.year})
            </h2>
            <p className="mt-2 text-sm text-muted">
              {slide.description} Create an account to save movies to your watchlist and unlock full trailers.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button variant="secondary" onClick={() => setTrailerOpen(false)}>
                Close
              </Button>
              <Button as={Link} to="/register" onClick={() => setTrailerOpen(false)}>
                Get started
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
