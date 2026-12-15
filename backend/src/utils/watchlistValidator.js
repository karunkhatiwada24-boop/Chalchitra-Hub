export function validateWatchlistItem(body, { partial = false } = {}) {
  const value = body ?? {};
  const fields = ["title", "year", "genre", "notes", "watched"];
  if (partial && !fields.some((field) => Object.hasOwn(value, field))) {
    return "At least one field is required";
  }

  if (!partial || Object.hasOwn(value, "title")) {
    if (typeof value.title !== "string" || value.title.trim().length < 1 || value.title.trim().length > 160) {
      return "Title must be between 1 and 160 characters";
    }
  }
  if (!partial || Object.hasOwn(value, "year")) {
    if (!Number.isInteger(value.year) || value.year < 1888 || value.year > 2100) {
      return "Year must be a whole number between 1888 and 2100";
    }
  }
  if (!partial || Object.hasOwn(value, "genre")) {
    if (typeof value.genre !== "string" || value.genre.trim().length < 1 || value.genre.trim().length > 80) {
      return "Genre must be between 1 and 80 characters";
    }
  }
  if (Object.hasOwn(value, "notes") && (typeof value.notes !== "string" || value.notes.length > 500)) {
    return "Notes must be at most 500 characters";
  }
  if (Object.hasOwn(value, "watched") && typeof value.watched !== "boolean") {
    return "Watched must be true or false";
  }
  return null;
}
