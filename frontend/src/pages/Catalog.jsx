import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookmarkPlus, Film } from "lucide-react";
import { getFilms } from "../api/films";
import { createWatchlistItem } from "../api/watchlist";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import DiscoveryMovies from "../components/DiscoveryMovies";

export default function Catalog() {
  const [params] = useSearchParams();
  const discovery = params.get("source") === "tmdb";
  return <>
    <div className="pt-8"><Container>
      <nav aria-label="Catalog source" className="flex gap-3">
        <Button as={Link} to="/catalog" variant={discovery ? "secondary" : undefined}>Community catalog</Button>
        <Button as={Link} to="/catalog?source=tmdb" variant={discovery ? undefined : "secondary"}>Discover movies</Button>
      </nav>
    </Container></div>
    {discovery ? <section className="py-8 sm:py-12"><Container>
      <p className="eyebrow">TMDB discovery</p>
      <h1 className="mt-3 font-display text-5xl font-bold sm:text-7xl">Discover movies</h1>
      <DiscoveryMovies />
    </Container></section> : <CommunityCatalog />}
  </>;
}

function CommunityCatalog() {
  const { user } = useAuth();
  const [films, setFilms] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    getFilms().then((data) => setFilms(data.films)).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);
  async function bookmark(film) {
    setError(""); setNotice("");
    try {
      await createWatchlistItem({ title: film.title, year: film.year, genre: film.genre, notes: "" });
      setNotice(`${film.title} added to your watchlist.`);
    } catch (err) { setError(err.message); }
  }
  const visible = films.filter((film) => `${film.title} ${film.genre}`.toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-8">
          <img src="/screening-room.svg" alt="" className="hidden w-72 shrink-0 lg:block xl:w-96" />
          <div className="flex-1"><p className="eyebrow">The screening room</p><h1 className="mt-3 font-display text-5xl font-bold sm:text-7xl">Film catalog</h1></div>
          <input aria-label="Search films or genres" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title or genre" className="w-full rounded-lg border border-white/15 bg-input px-4 py-3 text-sm sm:w-72" />
        </div>
        {error && <div className="mt-5"><Alert>{error}</Alert></div>}
        {notice && <p role="status" className="mt-5 text-sm text-success">{notice}</p>}
        {loading ? <p className="py-12 text-muted">Loading filmsâ€¦</p> : !visible.length ? (
          <div className="py-16 text-center"><Film className="mx-auto text-accent" /><p className="mt-3 text-muted">{query ? "No matching films." : "The catalog is waiting for its first film."}</p>{user?.role === "admin" && <Button as={Link} to="/studio" className="mt-4">Open studio</Button>}</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {visible.map((film) => <article key={film.id} className="overflow-hidden rounded-xl border border-white/10 bg-surface">
              <Link to={`/catalog/${film.id}`} aria-label={`View ${film.title} details`}>
                <img src={film.poster} alt={`Poster for ${film.title}`} className="aspect-[3/4] w-full object-cover" />
              </Link>
              <div className="p-5"><p className="text-xs uppercase tracking-widest text-accent">{film.genre} Â· {film.year}</p>
                <h2 className="mt-2 font-display text-3xl font-bold"><Link to={`/catalog/${film.id}`}>{film.title}</Link></h2>
                <p className="mt-2 text-sm leading-6 text-muted">{film.synopsis}</p>
                <Button as={Link} to={`/catalog/${film.id}`} variant="secondary" className="mt-4 mr-2">Reviews</Button>
                {user ? <Button variant="secondary" onClick={() => bookmark(film)} className="mt-4"><BookmarkPlus size={16} /> Watchlist</Button> : <Button as={Link} to="/login" variant="secondary" className="mt-4">Log in to save</Button>}
              </div>
            </article>)}
          </div>
        )}
      </Container>
    </section>
  );
}
