import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { savePicture } from "../api/films";
import ImagePicker from "../components/ui/ImagePicker";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Container from "../components/layout/Container";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [picture, setPicture] = useState(user.profile_picture || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  async function save(event) {
    event.preventDefault();
    if (!picture) { setError("Select a profile picture first."); return; }
    setSaving(true); setError(""); setMessage("");
    try {
      const data = await savePicture(picture);
      updateUser(data.user);
      setMessage("Profile picture saved.");
      if (!user.profile_picture && user.role !== "admin") navigate("/dashboard");
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Member identity</p>
            <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">Your profile</h1>
            <p className="mt-4 max-w-md leading-7 text-muted">Give your movie corner a face. Your picture appears alongside your account throughout Chalchitra Hub.</p>
          </div>
          <form onSubmit={save} className="rounded-xl border border-white/10 bg-surface p-5 sm:p-8">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="mt-1 text-sm text-muted">{user.email} · {user.role}</p>
            <div className="mt-6"><ImagePicker label="Profile picture" required={user.role !== "admin"} value={picture} onChange={setPicture} /></div>
            {error && <div className="mt-4"><Alert>{error}</Alert></div>}
            {message && <p role="status" className="mt-4 text-sm text-success">{message}</p>}
            <Button type="submit" disabled={saving} className="mt-5">{saving ? "Saving…" : "Save picture"}</Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
