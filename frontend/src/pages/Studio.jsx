import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { createFilm, deleteFilm, getFilms, updateFilm } from "../api/films";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import ImagePicker from "../components/ui/ImagePicker";

const blank = { title: "", year: new Date().getFullYear(), genre: "", synopsis: "", poster: "" };
const field = "mt-2 w-full rounded-lg border border-white/15 bg-input px-3 py-3 text-sm";
export default function Studio() {
  const { user } = useAuth();
  const [films, setFilms] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (user.role === "admin") getFilms().then((data) => setFilms(data.films)).catch((err) => setError(err.message));
  }, [user.role]);
  if (user.role !== "admin") return <Navigate to="/catalog" replace />;
  function reset() { setForm(blank); setEditing(null); }
  async function save(event) {
    event.preventDefault(); setError(""); setSaving(true);
    try {
      const payload = { ...form, year: Number(form.year), poster: form.poster || undefined };
      const data = editing ? await updateFilm(editing, payload) : await createFilm(payload);
      setFilms((prev) => [data.film, ...prev.filter((film) => film.id !== data.film.id)]);
      reset();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  async function remove(film) {
    if (!window.confirm(`Delete ${film.title} from the catalog?`)) return;
    try { await deleteFilm(film.id); setFilms((prev) => prev.filter((item) => item.id !== film.id)); if (editing === film.id) reset(); }
    catch (err) { setError(err.message); }
  }
  function edit(film) {
    setEditing(film.id); setForm({ title: film.title, year: film.year, genre: film.genre, synopsis: film.synopsis, poster: film.poster });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <section className="py-12 sm:py-20"><Container>
      <p className="eyebrow">Administration</p>
      <h1 className="mt-3 font-display text-5xl font-bold sm:text-7xl">Catalog studio</h1>
      <p className="mt-3 text-muted">Publish films and maintain the screening room collection.</p>
      {error && <div className="mt-5"><Alert>{error}</Alert></div>}
      <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(340px,0.8fr)_1.2fr]">
        <form onSubmit={save} className="rounded-xl border border-white/10 bg-surface p-5 sm:p-7">
          <h2 className="mb-5 text-xl font-semibold">{editing ? "Edit film" : "Publish a film"}</h2>
          <label className="block text-sm text-muted">Title<input required maxLength={160} className={field} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-sm text-muted">Year<input required type="number" min="1888" max="2100" className={field} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></label>
            <label className="text-sm text-muted">Genre<input required maxLength={80} className={field} value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} /></label>
          </div>
          <label className="mt-4 block text-sm text-muted">Synopsis<textarea required maxLength={1000} rows={4} className={field} value={form.synopsis} onChange={(e) => setForm({ ...form, synopsis: e.target.value })} /></label>
          <div className="mt-4"><ImagePicker label="Film poster" required={!editing} value={form.poster} onChange={(poster) => setForm((prev) => ({ ...prev, poster }))} /></div>
          <div className="mt-5 flex gap-3"><Button disabled={saving} type="submit">{saving ? "Saving…" : editing ? "Save changes" : "Publish film"}</Button>{editing && <Button type="button" variant="secondary" onClick={reset}>Cancel</Button>}</div>
        </form>
        <div><h2 className="mb-4 text-xl font-semibold">Published films <span className="text-muted">({films.length})</span></h2>
          <div className="grid gap-3">{films.map((film) => <article key={film.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-surface p-3">
            <img src={film.poster} alt="" className="h-20 w-14 rounded-md object-cover" />
            <div className="min-w-0 flex-1"><h3 className="font-semibold">{film.title}</h3><p className="text-xs text-muted">{film.year} · {film.genre}</p></div>
            <Button variant="secondary" onClick={() => edit(film)} aria-label={`Edit ${film.title}`}><Pencil size={15} /></Button>
            <Button variant="secondary" onClick={() => remove(film)} aria-label={`Delete ${film.title}`}><Trash2 size={15} /></Button>
          </article>)}</div>
          {!films.length && <p className="text-sm text-muted">No films published yet.</p>}
        </div>
      </div>
    </Container></section>
  );
}
