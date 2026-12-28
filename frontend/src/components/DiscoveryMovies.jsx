import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookmarkPlus, Film } from "lucide-react";
import { getDiscoveryMovies } from "../api/discovery";
import { createWatchlistItem } from "../api/watchlist";
import { useAuth } from "../hooks/useAuth";
import { MOODS } from "../data/landingData";
import Button from "./ui/Button";
import Alert from "./ui/Alert";

export default function DiscoveryMovies() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const mood = params.get("mood") || "";
  const sort = params.get("sort") || "popular";
  const page = Number(params.get("page")) || 1;
  return <DiscoveryResults key={JSON.stringify([query, mood, sort, page])}
    {...{ query, mood, sort, page }} onChange={(changes) => {
      const next = new URLSearchParams(params);
      Object.entries(changes).forEach(([key, value]) => {
        if (value) next.set(key, String(value)); else next.delete(key);
      });
      setParams(next);
    }} />;
}

function DiscoveryResults({ query, mood, sort, page, onChange }) {
  const { user } = useAuth();
  const [draft, setDraft] = useState(query);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    getDiscoveryMovies({ query, mood, sort, page })
      .then((data) => { if (active) setResult(data); })
      .catch((err) => { if (active) { setError(err.message); setResult({ movies: [] }); } });
    return () => { active = false; };
  }, [query, mood, sort, page]);

  async function bookmark(movie) {
    setError(""); setNotice("");
    if (!movie.year) { setError("This movie has no release year yet."); return; }
    try {
      await createWatchlistItem({ title: movie.title, year: movie.year, genre: (movie.genre || "Unknown").slice(0, 80), notes: "" });
      setNotice(movie.title + " added to your watchlist.");
    } catch (err) { setError(err.message); }
  }

  return <>
    <form className="mt-6 flex flex-wrap gap-3" onSubmit={(event) => {
      event.preventDefault();
      onChange({ q: draft.trim(), mood: "", sort: "popular", page: "" });
    }}>
      <input aria-label="Search TMDB movies" maxLength={160} value={draft} onChange={(event) => setDraft(event.target.value)}
        placeholder="Search movies" className="rounded-lg border border-white/15 bg-input px-4 py-3 text-sm" />
      <Button type="submit">Search</Button>
      <select aria-label="Movie mood" value={mood} onChange={(event) => onChange({ mood: event.target.value, q: "", page: "" })}
        className="rounded-lg border border-white/15 bg-input px-3 py-2 text-sm">
        <option value="">All moods</option>
        {MOODS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <select aria-label="Movie sort" disabled={Boolean(query)} value={sort} onChange={(event) => onChange({ sort: event.target.value, page: "" })}
        className="rounded-lg border border-white/15 bg-input px-3 py-2 text-sm">
        <option value="popular">Popular</option><option value="top-rated">Top rated</option>
      </select>
    </form>
    <p className="mt-3 text-xs text-muted">This product uses the <a className="underline" href="https://www.themoviedb.org/">TMDB API</a> but is not endorsed or certified by TMDB.</p>
    {error && <div className="mt-5"><Alert>{error}</Alert></div>}
    {notice && <p role="status" className="mt-5 text-sm text-success">{notice}</p>}
    {!result ? <p className="py-12 text-muted">Loading movies…</p> : !result.movies.length ?
      <p className="py-12 text-muted">No movies to display.</p> :
      <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {result.movies.map((movie) => <article key={movie.id} className="overflow-hidden rounded-xl border border-white/10 bg-surface">
          <Link to={"/movies/" + movie.id} aria-label={"View details for " + movie.title}>
          {movie.poster ? <img src={movie.poster} alt={"Poster for " + movie.title} loading="lazy" className="aspect-[3/4] w-full object-cover" /> :
            <div className="flex aspect-[3/4] items-center justify-center bg-input"><Film className="text-muted" /></div>}
          </Link>
          <div className="p-5">
            <p className="text-xs text-accent">{movie.year || "Year unknown"} · {movie.rating ? movie.rating.toFixed(1) + "/10" : "Unrated"}</p>
            <h2 className="mt-2 font-display text-3xl font-bold"><Link to={"/movies/" + movie.id} className="hover:text-accent">{movie.title}</Link></h2>
            <p className="mt-2 text-xs text-muted">{movie.genre}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{movie.synopsis || "No synopsis available."}</p>
            {user ? <Button variant="secondary" onClick={() => bookmark(movie)} className="mt-4"><BookmarkPlus size={16} /> Watchlist</Button> :
              <Button as={Link} to="/login" variant="secondary" className="mt-4">Log in to save</Button>}
          </div>
        </article>)}
      </div>}
    {result?.totalPages > 1 && <div className="mt-8 flex items-center gap-4">
      <Button variant="secondary" disabled={page <= 1} onClick={() => onChange({ page: page - 1 })}>Previous</Button>
      <span className="text-sm text-muted">Page {page} of {result.totalPages}</span>
      <Button variant="secondary" disabled={page >= result.totalPages} onClick={() => onChange({ page: page + 1 })}>Next</Button>
    </div>}
  </>;
}
