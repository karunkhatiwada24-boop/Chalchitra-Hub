import { AppError } from "../utils/AppError.js";

const genres = {
  12: "Adventure", 14: "Fantasy", 16: "Animation", 18: "Drama",
  27: "Horror", 28: "Action", 35: "Comedy", 36: "History",
  80: "Crime", 99: "Documentary", 878: "Science Fiction", 9648: "Mystery",
  10402: "Music", 10749: "Romance", 10751: "Family", 10752: "War",
  37: "Western", 53: "Thriller", 10770: "TV Movie",
};

const moods = {
  happy: "35|10751|16", emotional: "18", romantic: "10749",
  scary: "27|53", excited: "28|12", thoughtful: "99|18",
  "mind-blowing": "878|9648", relaxing: "10751|16|35",
};

export function mapMovie(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.original_title || "Untitled",
    year: Number(movie.release_date?.slice(0, 4)) || null,
    genre: (movie.genre_ids || []).map((id) => genres[id]).filter(Boolean).join(", "),
    synopsis: movie.overview || "",
    poster: movie.poster_path ? "https://image.tmdb.org/t/p/w500" + movie.poster_path : null,
    rating: Number.isFinite(movie.vote_average) ? movie.vote_average : null,
  };
}

export async function getMovieDetails(id, fetcher = fetch) {
  if (!Number.isSafeInteger(id) || id < 1) throw new AppError("Invalid movie ID", 400);
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new AppError("TMDB is not configured.", 503);
  let response;
  try {
    response = await fetcher("https://api.themoviedb.org/3/movie/" + id, {
      headers: { Authorization: "Bearer " + token, accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new AppError("Unable to load movie details. Please try again.", 502);
  }
  if (response.status === 404) throw new AppError("Movie not found", 404);
  if (!response.ok) throw new AppError("Unable to load movie details. Please try again.", 502);
  const movie = await response.json();
  return {
    ...mapMovie({ ...movie, genre_ids: (movie.genres || []).map((genre) => genre.id) }),
    genre: (movie.genres || []).map((genre) => genre.name).join(", "),
    backdrop: movie.backdrop_path ? "https://image.tmdb.org/t/p/w1280" + movie.backdrop_path : null,
    runtime: movie.runtime || null,
  };
}

export async function discoverMovies({ query = "", mood = "", sort = "popular", page = 1 } = {}, fetcher = fetch) {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new AppError("TMDB is not configured. Add the read access token to the backend environment.", 503);
  if (typeof query !== "string" || query.length > 160 || typeof mood !== "string" ||
      (mood && !Object.hasOwn(moods, mood)) || !["popular", "top-rated"].includes(sort) ||
      !Number.isInteger(page) || page < 1 || page > 500) {
    throw new AppError("Invalid discovery parameters", 400);
  }
  const term = query.trim();
  const path = term ? "/search/movie" : mood ? "/discover/movie" :
    sort === "top-rated" ? "/movie/top_rated" : "/movie/popular";
  const url = new URL("https://api.themoviedb.org/3" + path);
  url.searchParams.set("page", String(page));
  url.searchParams.set("include_adult", "false");
  if (term) url.searchParams.set("query", term);
  if (!term && mood) {
    url.searchParams.set("with_genres", moods[mood]);
    url.searchParams.set("sort_by", sort === "top-rated" ? "vote_average.desc" : "popularity.desc");
    if (sort === "top-rated") url.searchParams.set("vote_count.gte", "100");
  }
  let response;
  try {
    response = await fetcher(url, {
      headers: { Authorization: "Bearer " + token, accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("TMDB request failed");
    const data = await response.json();
    return {
      movies: (data.results || []).map(mapMovie),
      page: data.page || page,
      totalPages: Math.min(data.total_pages || 0, 500),
    };
  } catch {
    throw new AppError("Unable to load movies from TMDB. Please try again.", 502);
  }
}
