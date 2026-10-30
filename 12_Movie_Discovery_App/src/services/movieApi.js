const OMDB_BASE_URL = "https://www.omdbapi.com/";
const TVMAZE_BASE_URL = "https://api.tvmaze.com";

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

async function fetchData(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

function checkOMDbKey() {
  if (!OMDB_API_KEY) {
    throw new Error(
      "OMDb API key missing. Check your .env file."
    );
  }
}

function formatMovie(movie) {
  return {
    id: `movie-${movie.imdbID}`,
    externalId: movie.imdbID,

    title: movie.Title || "Untitled",
    year: movie.Year || "N/A",
    type: "movie",

    poster:
      movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : null,

    rating:
      movie.imdbRating && movie.imdbRating !== "N/A"
        ? movie.imdbRating
        : "N/A",

    genre: movie.Genre || "Unknown",
    plot: movie.Plot || "No description available.",

    director: movie.Director || "Unknown",
    actors: movie.Actors || "Unknown",
    runtime: movie.Runtime || "N/A",
    language: movie.Language || "N/A",

    source: "OMDb",
  };
}

function formatShow(show) {
  return {
    id: `show-${show.id}`,
    externalId: show.id,

    title: show.name || "Untitled",

    year: show.premiered
      ? show.premiered.slice(0, 4)
      : "N/A",

    type: "series",

    poster:
      show.image?.original ||
      show.image?.medium ||
      null,

    rating: show.rating?.average || "N/A",

    genre: show.genres?.join(", ") || "Unknown",

    plot: show.summary
      ? show.summary.replace(/<[^>]*>/g, "")
      : "No description available.",

    language: show.language || "N/A",
    status: show.status || "Unknown",
    network: show.network?.name || "N/A",

    source: "TVmaze",
  };
}

export async function searchMovies(query, page = 1) {
  if (!query?.trim()) return [];

  checkOMDbKey();

  const url = new URL(OMDB_BASE_URL);

  url.searchParams.set("apikey", OMDB_API_KEY);
  url.searchParams.set("s", query.trim());
  url.searchParams.set("type", "movie");
  url.searchParams.set("page", page);

  const data = await fetchData(url);

  if (data.Response === "False") {
    if (data.Error === "Movie not found!") return [];
    throw new Error(data.Error);
  }

  const movies = await Promise.all(
    data.Search.map(async (movie) => {
      try {
        return await getMovieDetails(movie.imdbID);
      } catch (error) {
        console.error("Movie details error:", error);
        return null;
      }
    })
  );

  return movies.filter(Boolean);
}

export async function getMovieDetails(imdbID) {
  checkOMDbKey();

  const url = new URL(OMDB_BASE_URL);

  url.searchParams.set("apikey", OMDB_API_KEY);
  url.searchParams.set("i", imdbID);
  url.searchParams.set("plot", "full");

  const data = await fetchData(url);

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found.");
  }

  return formatMovie(data);
}

export async function getIndianMovies() {
  const indianMovieTitles = [
    "Dangal",
    "3 Idiots",
    "Jawan",
    "12th Fail",
    "Drishyam",
    "RRR",
    "Lagaan",
    "Taare Zameen Par",
    "Zindagi Na Milegi Dobara",
    "Andhadhun",
    "Kahaani",
    "Queen",
  ];

  const results = await Promise.all(
    indianMovieTitles.map(async (title) => {
      try {
        checkOMDbKey();

        const url = new URL(OMDB_BASE_URL);

        url.searchParams.set("apikey", OMDB_API_KEY);
        url.searchParams.set("t", title);
        url.searchParams.set("type", "movie");
        url.searchParams.set("plot", "full");

        const data = await fetchData(url);

        if (data.Response === "False") {
          console.warn(
            `Movie not found: ${title}`,
            data.Error
          );
          return null;
        }

        // Verify the movie is actually Indian.
        const countries = (data.Country || "")
          .split(",")
          .map((country) => country.trim());

        if (!countries.includes("India")) {
          console.warn(
            `${title} was not listed as an Indian movie.`
          );
          return null;
        }

        return formatMovie(data);

      } catch (error) {
        console.error(
          `Error fetching ${title}:`,
          error
        );

        return null;
      }
    })
  );

  return results.filter(Boolean);
}

export async function getTrendingMovies() {
  const titles = [
    "Avengers",
    "Interstellar",
    "Inception",
    "The Dark Knight",
    "Dune",
  ];

  return fetchCuratedMovies(titles);
}

async function fetchCuratedMovies(titles) {
  const results = await Promise.all(
    titles.map(async (title) => {
      try {
        const movies = await searchMovies(title);

        return movies[0] || null;
      } catch (error) {
        console.error(`Error fetching ${title}:`, error);
        return null;
      }
    })
  );

  const uniqueMovies = new Map();

  results.filter(Boolean).forEach((movie) => {
    uniqueMovies.set(movie.id, movie);
  });

  return Array.from(uniqueMovies.values());
}


export async function searchShows(query) {
  if (!query?.trim()) return [];

  const url =
    `${TVMAZE_BASE_URL}/search/shows?q=${encodeURIComponent(query)}`;

  const data = await fetchData(url);

  return data.map((item) => formatShow(item.show));
}

export async function getShowDetails(showId) {
  const url =
    `${TVMAZE_BASE_URL}/shows/${showId}?embed=cast`;

  const data = await fetchData(url);

  return {
    ...formatShow(data),

    cast:
      data._embedded?.cast?.map(
        (item) => item.person.name
      ) || [],

    officialSite: data.officialSite || null,
  };
}

export async function getKoreanDramas() {
  const titles = [
    "Crash Landing on You",
    "Queen of Tears",
    "Goblin",
    "Business Proposal",
    "Descendants of the Sun",
    "Lovely Runner",
    "Reply 1988",
    "Twenty Five Twenty One",
    "The Glory",
    "Extraordinary Attorney Woo",
  ];

  const results = await Promise.all(
    titles.map(async (title) => {
      try {
        return await searchShows(title);
      } catch (error) {
        console.error(`Error fetching ${title}:`, error);
        return [];
      }
    })
  );

  const uniqueShows = new Map();

  results.flat().forEach((show) => {
    uniqueShows.set(show.id, show);
  });

  return Array.from(uniqueShows.values());
}

export async function searchAll(query) {
  if (!query?.trim()) return [];

  const [movieResults, showResults] =
    await Promise.allSettled([
      searchMovies(query),
      searchShows(query),
    ]);

  const movies =
    movieResults.status === "fulfilled"
      ? movieResults.value
      : [];

  const shows =
    showResults.status === "fulfilled"
      ? showResults.value
      : [];

  return [...movies, ...shows];
}

export const genres = [
  "All",
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
];

export function getGenres() {
  return genres;
}

export function filterByGenre(items, selectedGenre) {
  if (!selectedGenre || selectedGenre === "All") {
    return items;
  }

  return items.filter((item) =>
    item.genre
      ?.toLowerCase()
      .includes(selectedGenre.toLowerCase())
  );
}

export function getPoster(poster) {
  if (!poster || poster === "N/A") return null;
  return poster;
}

export function getBackdrop(backdrop) {
  if (!backdrop || backdrop === "N/A") return null;
  return backdrop;
}
