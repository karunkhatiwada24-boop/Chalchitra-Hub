import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import MoviePosterCard from "./MoviePosterCard";
import { POPULAR_MOVIES } from "../../data/landingData";

export default function PopularMovies() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.7px] text-white">
              Everyone&apos;s talking about
            </h2>
            <p className="mt-1 text-sm text-muted">
              The films finding their way onto every watchlist.
            </p>
          </div>
          <Link
            to="/catalog?source=tmdb"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-white"
          >
            See what&apos;s popular
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {POPULAR_MOVIES.map((movie) => (
            <MoviePosterCard key={movie.id} movie={movie} />
          ))}
        </div>
      </Container>
    </section>
  );
}
