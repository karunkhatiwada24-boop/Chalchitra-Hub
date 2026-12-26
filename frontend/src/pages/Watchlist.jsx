import { useCallback, useEffect, useState } from "react";
import { Check, Clapperboard, Pencil, Plus, Trash2, X } from "lucide-react";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { createWatchlistItem, deleteWatchlistItem, getAllWatchlistItems, getWatchlist, updateWatchlistItem } from "../api/watchlist";

const emptyForm = { title: "", year: new Date().getFullYear(), genre: "", notes: "" };

export default function Watchlist() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = user.role === "admin" ? await getAllWatchlistItems() : await getWatchlist();
      setItems(data.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user.role]);

  useEffect(() => {
    let active = true;
    const request = user.role === "admin" ? getAllWatchlistItems() : getWatchlist();
    request.then((data) => { if (active) setItems(data.items); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user.role]);

  function startEdit(item) {
    setEditing(item.id);
    setForm({ title: item.title, year: item.year, genre: item.genre, notes: item.notes || "" });
    setError("");
  }

  function cancelEdit() {
    setEditing(null);
    setForm(emptyForm);
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editing) await updateWatchlistItem(editing, form);
      else await createWatchlistItem(form);
      cancelEdit();
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleWatched(item) {
    try {
      await updateWatchlistItem(item.id, { watched: !item.watched });
      await refresh();
    } catch (err) { setError(err.message); }
  }

  async function remove(item) {
    if (!window.confirm(`Remove “${item.title}” from your watchlist?`)) return;
    try {
      await deleteWatchlistItem(item.id);
      await refresh();
    } catch (err) { setError(err.message); }
  }

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-5xl">
        <p className="eyebrow">Your movie collection</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-5xl font-bold tracking-wide sm:text-6xl">My watchlist</h1>
            <p className="mt-3 text-sm leading-7 text-muted">Keep track of the films you want to see and the ones you’ve watched.</p>
          </div>
          <span className="rounded-full border border-white/10 bg-surface px-4 py-2 text-xs text-muted">{items.length} {items.length === 1 ? "film" : "films"}</span>
        </div>

        {error && <div className="mt-6"><Alert>{error}</Alert></div>}

        <Card className="mt-8 p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-semibold text-white">{editing ? <Pencil size={16} className="text-accent" /> : <Plus size={17} className="text-accent" />}{editing ? "Edit film" : "Add a film"}</h2>
          <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-xs text-muted">Film title<input required maxLength={160} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. The Lunchbox" className="mt-2 w-full rounded-lg border border-white/10 bg-input px-3.5 py-3 text-sm text-white outline-none focus:border-accent" /></label>
            <label className="text-xs text-muted">Genre<input required maxLength={80} value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} placeholder="Drama" className="mt-2 w-full rounded-lg border border-white/10 bg-input px-3.5 py-3 text-sm text-white outline-none focus:border-accent" /></label>
            <label className="text-xs text-muted">Release year<input required type="number" min="1888" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} className="mt-2 w-full rounded-lg border border-white/10 bg-input px-3.5 py-3 text-sm text-white outline-none focus:border-accent" /></label>
            <label className="text-xs text-muted sm:col-span-2">Notes <span className="text-subtle">(optional, up to 500 characters)</span><textarea maxLength={500} rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Why is this one on your list?" className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-input px-3.5 py-3 text-sm text-white outline-none focus:border-accent" /></label>
            <div className="flex gap-2 sm:col-span-2"><Button type="submit" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Add to watchlist"}</Button>{editing && <Button type="button" variant="secondary" onClick={cancelEdit}><X size={15} /> Cancel</Button>}</div>
          </form>
        </Card>

        <div className="mt-9 flex items-center gap-2"><Clapperboard size={18} className="text-accent" /><h2 className="text-lg font-semibold">{user.role === "admin" ? "All members’ films" : "Your films"}</h2></div>
        {loading ? <p className="py-10 text-sm text-muted">Loading watchlist…</p> : items.length === 0 ? (
          <Card className="mt-4 py-12 text-center"><Clapperboard size={25} className="mx-auto text-subtle" /><p className="mt-4 text-sm text-muted">Your list is ready for its first film.</p></Card>
        ) : (
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <Card key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className={`font-semibold ${item.watched ? "text-muted line-through" : "text-white"}`}>{item.title}</h3><span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-muted">{item.year}</span><span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-muted">{item.genre}</span>{item.watched && <span className="text-[11px] text-success">Watched</span>}</div>{item.notes && <p className="mt-2 text-sm text-muted">{item.notes}</p>}{user.role === "admin" && <p className="mt-2 text-xs text-subtle">Member #{item.user_id}</p>}</div>
                {(user.role !== "admin" || item.user_id === user.id) && <div className="flex shrink-0 gap-2"><Button variant="secondary" onClick={() => toggleWatched(item)} aria-label={item.watched ? "Mark unwatched" : "Mark watched"}><Check size={15} />{item.watched ? "Unwatched" : "Watched"}</Button><Button variant="secondary" onClick={() => startEdit(item)} aria-label={`Edit ${item.title}`}><Pencil size={15} /></Button><Button variant="secondary" onClick={() => remove(item)} aria-label={`Delete ${item.title}`}><Trash2 size={15} /></Button></div>}
              </Card>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
