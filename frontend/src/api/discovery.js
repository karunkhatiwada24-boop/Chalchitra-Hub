import { api } from "./client";

export function getDiscoveryMovies({ query = "", mood = "", sort = "popular", page = 1 }) {
  const params = new URLSearchParams({ query, mood, sort, page: String(page) });
  return api("/discovery/movies?" + params.toString());
}
