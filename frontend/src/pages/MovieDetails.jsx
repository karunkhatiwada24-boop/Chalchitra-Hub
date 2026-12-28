import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import { FEATURED_MOVIES, POPULAR_MOVIES, HERO_SLIDES } from "../data/landingData";
import { getMovieId, getMovieImages } from "../data/movieImages";

export default function MovieDetails() {
  const { id } = useParams();
  return <MovieDetailsContent key={id} id={id} />;
}

function MovieDetailsContent({ id }) {
  const local = [...FEATURED_MOVIES, ...POPULAR_MOVIES].find((movie) => String(getMovieId(movie.title)) === id);
  const slide = HERO_SLIDES.find((movie) => String(getMovieId(movie.title)) === id);
  const images = local ? getMovieImages(local.title) : {};
  const [movie, setMovie] = useState(local ? {
    ...local, ...images, genre: local.genres, synopsis: slide?.description || local.tagline,
  } : null);
  const [loading, setLoading] = useState(!local);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api("/discovery/movies/" + encodeURIComponent(id))
      .then((data) => {
        if (active) setMovie({
          ...data.movie,
          ...(local && getMovieImages(local.title).poster ? { poster: getMovieImages(local.title).poster } : {}),
          ...(local && getMovieImages(local.title).backdrop ? { backdrop: getMovieImages(local.title).backdrop } : {}),
        });
      })
      .catch((err) => { if (active && !local) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, local]);

  return <section className="py-10 sm:py-16"><Container>
    <Link to="/catalog?source=tmdb" className="text-sm text-accent">Back to movie discovery</Link>
    {loading ? <p className="mt-6 text-muted">Loading movie details…</p> :
      !movie ? <div className="mt-6"><Alert>{error || "Movie not found."}</Alert></div> : <>
        {movie.backdrop && <img src={movie.backdrop} alt="" className="mt-6 max-h-[420px] w-full rounded-xl object-cover" />}
        <div className="mt-6 flex flex-col gap-6 sm:flex-row">
          {movie.poster && <img src={movie.poster} alt={"Poster for " + movie.title} className="w-48 rounded-xl object-cover" />}
          <div>
            <p className="eyebrow">Movie details</p>
            <h1 className="mt-3 font-display text-5xl font-bold">{movie.title}</h1>
            <p className="mt-3 text-sm text-accent">{[movie.year, movie.genre, movie.runtime && movie.runtime + " min", movie.rating && movie.rating + "/10"].filter(Boolean).join(" · ")}</p>
            <p className="mt-5 max-w-2xl leading-7 text-muted">{movie.synopsis || "No synopsis available."}</p>
          </div>
        </div>
      </>}
  </Container></section>;
}
