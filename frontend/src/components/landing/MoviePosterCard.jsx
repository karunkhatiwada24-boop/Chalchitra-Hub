import { useState } from "react";
import { ArrowUpRight, Bookmark, Film, Star } from "lucide-react";

export default function MoviePosterCard({ movie }) {
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <article className="group flex flex-col">
      <div
        className="relative aspect-[2/3] overflow-hidden rounded-[12px] border border-white/[0.08] transition-transform duration-200 group-hover:-translate-y-1 group-hover:border-white/20"
        style={{
          backgroundImage: `linear-gradient(155deg, ${movie.palette[0]}, ${movie.palette[1]})`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
        />

        {/* Top badges */}
        <div className="relative z-10 flex items-start justify-between p-2.5">
          <span className="inline-flex items-center gap-1 rounded-[6px] bg-black/75 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            {movie.rating}
          </span>

          <button
            type="button"
            onClick={() => setBookmarked((prev) => !prev)}
            aria-label={
              bookmarked
                ? `Remove ${movie.title} from watchlist`
                : `Add ${movie.title} to watchlist`
            }
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border transition-colors ${
              bookmarked
                ? "border-accent bg-accent text-white"
                : "border-white/15 bg-black/60 text-white/85 hover:border-white/35 hover:text-white"
            }`}
          >
            <Bookmark size={13} className={bookmarked ? "fill-current" : ""} />
          </button>
        </div>

        {/* Stylized poster centerpiece */}
        <div className="relative z-10 flex h-[62%] flex-col items-center justify-center px-4 text-center">
          <div
            className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30"
            style={{ color: movie.accent }}
          >
            <Film size={20} />
          </div>
          <p className="font-display-hero text-2xl tracking-wide text-white/95 uppercase">
            {movie.title}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[11px] text-white/65">
            {movie.tagline}
          </p>
        </div>

        {/* Hover overlay CTA */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1.5 text-[11px] font-medium text-white ring-1 ring-white/15">
            View details
            <ArrowUpRight size={12} />
          </span>
        </div>
      </div>

      <h3 className="mt-3 text-[15px] font-semibold text-white transition-colors group-hover:text-accent">
        {movie.title}
      </h3>
      <p className="mt-0.5 text-[12px] text-muted">
        {movie.year} &middot; {movie.genres}
      </p>
    </article>
  );
}
