const imageNames = {
  interstellar: "interstellar",
  inception: "inception",
  parasite: "parasite",
  "the dark knight": "dark-knight",
  whiplash: "whiplash",
  "la la land": "la-la-land",
  "the grand budapest hotel": "grand-budapest",
  "the conjuring": "conjuring",
};

export const movieIds = {
  interstellar: 157336, inception: 27205, parasite: 496243,
  "the dark knight": 155, whiplash: 244786, "la la land": 313369,
  "the grand budapest hotel": 120467, "the conjuring": 138843,
};

export function getMovieId(title) {
  return movieIds[title.toLowerCase()];
}

export function getMovieImages(title) {
  const name = imageNames[title.toLowerCase()];
  if (!name) return {};
  const base = import.meta.env.BASE_URL + "images/movies/" + name;
  return {
    poster: base + "-poster.jpg",
    backdrop: ["interstellar", "inception", "parasite"].includes(name) ? base + "-backdrop.jpg" : null,
  };
}
