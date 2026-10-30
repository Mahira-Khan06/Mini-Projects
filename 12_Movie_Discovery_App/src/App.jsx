
import React, { useEffect, useState } from "react";

import {
  searchMovies,
  searchAll,
  getMovieDetails,
  getShowDetails,
  getKoreanDramas,
  getGenres,
  filterByGenre,
} from "./services/movieApi";

import "./App.css";

const initialWatchlist = JSON.parse(
  localStorage.getItem("movieWatchlist") || "[]"
);

function App() {
  const [trending, setTrending] = useState([]);
  const [indianMovies, setIndianMovies] = useState([]);
  const [koreanDramas, setKoreanDramas] = useState([]);
  const [genres, setGenres] = useState([]);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const [selectedGenre, setSelectedGenre] = useState("All");

  const [watchlist, setWatchlist] = useState(initialWatchlist);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        searchMovies("Avengers"),
        searchMovies("Dangal"),
        getKoreanDramas(),
      ]);

      const [trendingData, indianData, koreanData] = results;

      if (trendingData.status === "fulfilled") {
        setTrending(trendingData.value);
      }

      if (indianData.status === "fulfilled") {
        setIndianMovies(indianData.value);
      }

      if (koreanData.status === "fulfilled") {
        setKoreanDramas(koreanData.value);
      }

      setGenres(getGenres());

      if (
        trendingData.status === "rejected" &&
        indianData.status === "rejected" &&
        koreanData.status === "rejected"
      ) {
        setError("Unable to load content. Please try again.");
      }

      setLoading(false);
    }

    loadMovies();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "movieWatchlist",
      JSON.stringify(watchlist)
    );
  }, [watchlist]);

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      try {
        const results = await searchAll(search);

        if (active) {
          setSearchResults(results);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  function toggleWatchlist(item) {
    const exists = watchlist.some(
      (savedItem) => savedItem.id === item.id
    );

    if (exists) {
      setWatchlist((prev) =>
        prev.filter((savedItem) => savedItem.id !== item.id)
      );
    } else {
      setWatchlist((prev) => [...prev, item]);
    }
  }

  async function openMovie(item) {
    try {
      let details;

      if (item.type === "series") {
        details = await getShowDetails(item.externalId);
      } else {
        details = await getMovieDetails(item.externalId);
      }

      setSelectedMovie(details);
    } catch (err) {
      setError(err.message);
    }
  }

  const genreFilteredMovies = filterByGenre(
    indianMovies,
    selectedGenre
  );

  const displayedMovies =
    searchResults !== null
      ? searchResults
      : genreFilteredMovies;

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <a href="#home" className="logo">
          <span>◈</span> FRAME
        </a>

        <div className="nav-links">
          <a href="#home">Discover</a>
          <a href="#trending">Movies</a>
          <a href="#indian">Indian Cinema</a>
          <a href="#kdrama">K-Dramas</a>
        </div>

        <button
          className="watchlist-nav"
          onClick={() =>
            document
              .getElementById("watchlist")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          ♡ Watchlist ({watchlist.length})
        </button>

      </nav>

      {/* HERO */}

      <header className="hero" id="home">

        <div className="hero-content">

          <p className="eyebrow">
            YOUR PERSONAL CINEMA
          </p>

          <h1>
            Every film has<br />
            a story to tell.
          </h1>

          <p className="hero-description">
            Discover films worth watching.
            Find your next favourite story.
          </p>

          <button
            className="hero-button"
            onClick={() =>
              document
                .getElementById("trending")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Movies →
          </button>

        </div>

        <div className="hero-decoration">
          <span>01</span>
          <div></div>
          <span>THE MOVIE COLLECTION</span>
        </div>

      </header>

      {/* MAIN CONTENT */}

      <main className="content">

        {/* SEARCH */}

        <section className="search-section">

          <div>
            <p className="eyebrow">FIND YOUR NEXT WATCH</p>
            <h2>What are you in the mood for?</h2>
          </div>

          <div className="search-box">

            <span>⌕</span>

            <input
              type="search"
              placeholder="Search movies, K-dramas, TV shows..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

          </div>

        </section>

        {/* ERROR */}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* LOADING */}

        {loading && (
          <div className="loading">
            Loading your movie collection...
          </div>
        )}

        {!loading && (

          <>

            {/* TRENDING MOVIES */}

            {searchResults === null && (

              <section
                className="movie-section"
                id="trending"
              >

                <div className="section-heading">

                  <div>
                    <p className="eyebrow">MOVIE PICKS</p>
                    <h2>Trending & Popular Movies</h2>
                  </div>

                  <span className="section-number">
                    01 / 04
                  </span>

                </div>

                <div className="movie-grid">

                  {trending.slice(0, 10).map((movie) => (

                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onClick={openMovie}
                      watchlist={watchlist}
                      toggleWatchlist={toggleWatchlist}
                    />

                  ))}

                </div>

                {trending.length === 0 && (
                  <p className="empty-message">
                    No movie data available.
                  </p>
                )}

              </section>

            )}

            {/* INDIAN CINEMA */}

            <section
              className="movie-section"
              id="indian"
            >

              <div className="section-heading">

                <div>
                  <p className="eyebrow">MADE IN INDIA</p>

                  <h2>
                    {searchResults !== null
                      ? "Search Results"
                      : "Indian Cinema"}
                  </h2>
                </div>

                <span className="section-number">
                  02 / 04
                </span>

              </div>

              {/* GENRE FILTERS */}

              {searchResults === null && (

                <div className="genre-filters">

                  {genres.map((genre) => (

                    <button
                      key={genre}
                      className={
                        selectedGenre === genre
                          ? "genre active"
                          : "genre"
                      }
                      onClick={() =>
                        setSelectedGenre(genre)
                      }
                    >
                      {genre}
                    </button>

                  ))}

                </div>

              )}

              <div className="movie-grid">

                {displayedMovies.slice(0, 12).map((movie) => (

                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={openMovie}
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                  />

                ))}

              </div>

              {displayedMovies.length === 0 && (
                <p className="empty-message">
                  No results found. Try another search or genre.
                </p>
              )}

            </section>

            {/* KOREAN DRAMAS */}

            {searchResults === null && (

              <section
                className="movie-section"
                id="kdrama"
              >

                <div className="section-heading">

                  <div>
                    <p className="eyebrow">KOREAN ENTERTAINMENT</p>
                    <h2>K-Dramas & TV Shows</h2>
                  </div>

                  <span className="section-number">
                    03 / 04
                  </span>

                </div>

                <div className="movie-grid">

                  {koreanDramas.map((show) => (

                    <MovieCard
                      key={show.id}
                      movie={show}
                      onClick={openMovie}
                      watchlist={watchlist}
                      toggleWatchlist={toggleWatchlist}
                    />

                  ))}

                </div>

                {koreanDramas.length === 0 && (
                  <p className="empty-message">
                    No shows available right now.
                  </p>
                )}

              </section>

            )}

            {/* WATCHLIST */}

            <section
              className="movie-section"
              id="watchlist"
            >

              <div className="section-heading">

                <div>
                  <p className="eyebrow">SAVED FOR LATER</p>
                  <h2>Your Watchlist</h2>
                </div>

                <span className="section-number">
                  04 / 04
                </span>

              </div>

              {watchlist.length > 0 ? (

                <div className="movie-grid">

                  {watchlist.map((movie) => (

                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onClick={openMovie}
                      watchlist={watchlist}
                      toggleWatchlist={toggleWatchlist}
                    />

                  ))}

                </div>

              ) : (

                <div className="empty-message">
                  <h3>Your watchlist is empty.</h3>
                  <p>Save movies and shows you want to watch later.</p>
                </div>

              )}

            </section>

          </>

        )}

      </main>

      {/* DETAILS MODAL */}

      {selectedMovie && (

        <div
          className="modal"
          onClick={() => setSelectedMovie(null)}
        >

          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
            >
              ×
            </button>

            {selectedMovie.poster && (

              <img
                className="modal-backdrop"
                src={selectedMovie.poster}
                alt={selectedMovie.title}
              />

            )}

            <div className="modal-info">

              <p className="eyebrow">
                {selectedMovie.type === "series"
                  ? "TV SHOW DETAILS"
                  : "MOVIE DETAILS"}
              </p>

              <h2>{selectedMovie.title}</h2>

              <div className="movie-meta">

                <span>
                  ★ {selectedMovie.rating || "N/A"}
                </span>

                <span>
                  {selectedMovie.year || "Unknown"}
                </span>

                <span>
                  {selectedMovie.runtime || "N/A"}
                </span>

              </div>

              <p className="modal-overview">
                {selectedMovie.plot ||
                  "No description available."}
              </p>

              {selectedMovie.director && (
                <p>
                  <strong>Director:</strong>{" "}
                  {selectedMovie.director}
                </p>
              )}

              {selectedMovie.actors && (
                <p>
                  <strong>Cast:</strong>{" "}
                  {selectedMovie.actors}
                </p>
              )}

              {selectedMovie.cast?.length > 0 && (
                <p>
                  <strong>Cast:</strong>{" "}
                  {selectedMovie.cast.join(", ")}
                </p>
              )}

              {selectedMovie.genre && (
                <p>
                  <strong>Genre:</strong>{" "}
                  {selectedMovie.genre}
                </p>
              )}

              <button
                className="hero-button"
                onClick={() =>
                  toggleWatchlist(selectedMovie)
                }
              >
                {watchlist.some(
                  (movie) => movie.id === selectedMovie.id
                )
                  ? "Remove from Watchlist"
                  : "♡ Add to Watchlist"}
              </button>

            </div>

          </div>

        </div>

      )}


    </div>
  );
}

function MovieCard({
  movie,
  onClick,
  watchlist,
  toggleWatchlist,
}) {

  const saved = watchlist.some(
    (item) => item.id === movie.id
  );

  return (

    <article className="movie-card">

      <div
        className="poster-container"
        onClick={() => onClick(movie)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter") onClick(movie);
        }}
      >

        {movie.poster ? (

          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
          />

        ) : (

          <div className="no-poster">
            No poster available
          </div>

        )}

        <span className="rating">
          ★ {movie.rating || "N/A"}
        </span>

        {movie.type === "series" && (
          <span className="rating">
            TV SHOW
          </span>
        )}

      </div>

      <div className="movie-info">

        <div>

          <h3>{movie.title}</h3>

          <p>
            {movie.year || "Release date unknown"}
          </p>

        </div>

        <button
          className={saved ? "save-movie saved" : "save-movie"}
          onClick={() => toggleWatchlist(movie)}
          aria-label={
            saved
              ? "Remove from watchlist"
              : "Add to watchlist"
          }
        >
          {saved ? "♥" : "♡"}
        </button>

      </div>

    </article>

  );
}

export default App;
