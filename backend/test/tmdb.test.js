import test from "node:test";
import assert from "node:assert/strict";
import { discoverMovies, mapMovie } from "../src/services/tmdb.js";

test("maps movie fields and handles missing poster", () => {
  assert.deepEqual(mapMovie({
    id: 42, title: "Example", release_date: "2020-01-01",
    genre_ids: [35, 9999], vote_average: 7.5,
  }), {
    id: 42, title: "Example", year: 2020, genre: "Comedy",
    synopsis: "", poster: null, rating: 7.5,
  });
});

test("discovery uses mood filters and returns paginated results", async () => {
  const previous = process.env.TMDB_READ_ACCESS_TOKEN;
  process.env.TMDB_READ_ACCESS_TOKEN = "test";
  try {
    const result = await discoverMovies({ mood: "scary", page: 2 }, async (url) => {
      assert.equal(url.pathname, "/3/discover/movie");
      assert.equal(url.searchParams.get("with_genres"), "27|53");
      assert.equal(url.searchParams.get("page"), "2");
      return { ok: true, json: async () => ({ results: [], page: 2, total_pages: 4 }) };
    });
    assert.deepEqual(result, { movies: [], page: 2, totalPages: 4 });
    await assert.rejects(discoverMovies({ mood: "invalid" }), { status: 400 });
    await assert.rejects(discoverMovies({}, async () => { throw new Error("offline"); }), { status: 502 });
  } finally {
    if (previous === undefined) delete process.env.TMDB_READ_ACCESS_TOKEN;
    else process.env.TMDB_READ_ACCESS_TOKEN = previous;
  }
});
