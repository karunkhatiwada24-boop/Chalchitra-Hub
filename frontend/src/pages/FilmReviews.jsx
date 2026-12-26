import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { getFilms } from "../api/films";
import { getReviews, createReview, updateReview, deleteReview } from "../api/reviews";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";

export default function FilmReviews() {
  const { id } = useParams();
  const { user } = useAuth();
  const [film, setFilm] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    let active = true;
    Promise.all([getFilms(), getReviews(id)]).then(([catalog, data]) => {
      if (active) { setFilm(catalog.films.find((item) => String(item.id) === id)); setReviews(data.reviews); }
    }).catch((err) => { if (active) setError(err.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  function reset() { setEditing(null); setRating(5); setText(""); }
  async function refresh() { setReviews((await getReviews(id)).reviews); }
  async function save(event) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      if (editing) await updateReview(editing, { rating, text });
      else await createReview(id, { rating, text });
      reset(); await refresh();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  async function remove(review) {
    if (!window.confirm("Delete this review?")) return;
    setError("");
    try { await deleteReview(review.id); if (editing === review.id) reset(); await refresh(); }
    catch (err) { setError(err.message); }
  }
  const own = reviews.find((review) => review.user_id === user?.id);
  return <section className="py-12 sm:py-20"><Container>
    <Link to="/catalog" className="text-sm text-accent">← Back to catalog</Link>
    {loading ? <p className="mt-6 text-muted">Loading reviews…</p> : !film ? <p className="mt-6 text-muted">Film not found.</p> : <>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row">
        <img src={film.poster} alt="" className="h-48 w-36 rounded-lg object-cover" />
        <div className="self-center"><p className="eyebrow">Audience notebook</p><h1 className="mt-2 font-display text-5xl font-bold sm:text-7xl">{film.title}</h1><p className="mt-2 text-muted">{film.year} · {film.genre}</p></div>
      </div>
      {error && <div className="mt-6"><Alert>{error}</Alert></div>}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
        {user && (editing || !own) ? <form onSubmit={save} className="rounded-xl border border-white/10 bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-semibold">{editing ? "Edit review" : "Write a review"}</h2>
          <label className="mt-4 block text-sm text-muted">Rating<select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-2 block w-full rounded-lg border border-white/15 bg-input p-3">
            {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
          </select></label>
          <label className="mt-4 block text-sm text-muted">Your thoughts<textarea required maxLength={1000} rows={5} value={text} onChange={(e) => setText(e.target.value)} className="mt-2 w-full rounded-lg border border-white/15 bg-input p-3" /></label>
          <div className="mt-4 flex gap-3"><Button disabled={saving}>Save review</Button>{editing && <Button type="button" variant="secondary" onClick={reset}>Cancel</Button>}</div>
        </form> : !user && <Button as={Link} to="/login">Log in to review</Button>}
        <div><h2 className="mb-4 text-xl font-semibold">Audience reviews ({reviews.length})</h2>
          <div className="grid gap-3">{reviews.map((review) => <article key={review.id} className="rounded-xl border border-white/10 bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{review.author}</h3><span className="text-sm text-accent">{review.rating} / 5</span></div>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-muted">{review.text}</p>
            {(user?.id === review.user_id || user?.role === "admin") && <div className="mt-4 flex gap-2">
              <Button variant="secondary" onClick={() => { setEditing(review.id); setRating(review.rating); setText(review.text); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="Edit review"><Pencil size={15} /></Button>
              <Button variant="secondary" onClick={() => remove(review)} aria-label="Delete review"><Trash2 size={15} /></Button>
            </div>}
          </article>)}</div>
          {!reviews.length && <p className="text-sm text-muted">Be the first to share your thoughts.</p>}
        </div>
      </div>
    </>}
  </Container></section>;
}
