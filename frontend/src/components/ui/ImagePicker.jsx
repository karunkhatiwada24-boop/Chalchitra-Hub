import { ImagePlus } from "lucide-react";
import { useState } from "react";
import { readImage } from "../../utils/imageFile";

export default function ImagePicker({ label, value, onChange, required = false }) {
  const [error, setError] = useState("");
  async function select(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const image = await readImage(file);
      setError("");
      onChange(image);
    } catch (err) {
      setError(err.message);
      event.target.value = "";
    }
  }
  return (
    <label className="block text-sm text-muted">
      <span>{label}{required ? " *" : ""}</span>
      <span className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/25 bg-input p-3">
        {value ? <img src={value} alt="Selected preview" className="h-14 w-14 rounded-md object-cover" /> : <ImagePlus size={24} className="text-accent" />}
        <span className="text-xs">Choose PNG, JPEG or WebP · up to 2 MB</span>
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={select} className="sr-only" />
      </span>
      {error && <span role="alert" className="mt-1 block text-xs text-error">{error}</span>}
    </label>
  );
}
