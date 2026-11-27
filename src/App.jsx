import React, { useState } from "react";
import {
  Search,
  Play,
  Plus,
  Check,
  Menu,
  X,
  Bell,
  Film,
  Home,
  Heart,
  Tv,
} from "lucide-react";
import Register from "./pages/Register"
import Login from "./pages/Login";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import MovieDetails from "./pages/MovieDetails";
import "./App.css";


const movies = [
  {
    id: 1,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: "9.0",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 2,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: "8.8",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  },
  {
    id: 3,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    genre: "Action",
    year: 2019,
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    id: 5,
    title: "Joker",
    genre: "Drama",
    year: 2019,
    rating: "8.4",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 6,
    title: "Spider-Man",
    genre: "Action",
    year: 2021,
    rating: "8.2",
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  },
];

function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [watchlist, setWatchlist] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || movie.genre === category;

    return matchesSearch && matchesCategory;
  });

  const toggleWatchlist = (id) => {
    setWatchlist((previous) =>
      previous.includes(id)
        ? previous.filter((movieId) => movieId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="app">

      {/* NAVIGATION */}
      <header className="navbar">

        <div className="logo">
          FRANK<span>FLIX</span>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            <Home size={17} /> Home
          </a>

          <a href="#movies" onClick={() => setMenuOpen(false)}>
            <Film size={17} /> Movies
          </a>

          <a href="#movies" onClick={() => setMenuOpen(false)}>
            <Tv size={17} /> TV Series
          </a>

          <a href="#watchlist" onClick={() => setMenuOpen(false)}>
            <Heart size={17} /> My Watchlist
          </a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Bell className="notification-icon" size={21} />

          <div className="profile">F</div>
        </div>

      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="featured-label">
            <span></span> FRANKFLIX ORIGINAL
          </p>

          <h1>THE DARK<br />UNIVERSE</h1>

          <div className="movie-info">
            <span>2026</span>
            <span>Action</span>
            <span>2h 15m</span>
            <span className="rating">★ 9.2</span>
          </div>

          <p className="hero-description">
            Enter a world where nothing is what it seems.
            Discover an unforgettable journey filled with
            mystery, action and unexpected adventures.
          </p>

          <div className="hero-buttons">
            <button className="play-button">
              <Play size={19} fill="currentColor" />
              Watch Now
            </button>

            <button
              className="more-button"
              onClick={() =>
                document.getElementById("movies").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Movies
            </button>
          </div>

        </div>

        <div className="hero-overlay"></div>

      </section>

      {/* MOVIES SECTION */}
      <main className="main-content" id="movies">

        <div className="section-heading">
          <div>
            <p className="small-heading">EXPLORE OUR COLLECTION</p>
            <h2>Popular Movies</h2>
          </div>

          <p className="movie-count">
            {filteredMovies.length} Movies
          </p>
        </div>

        {/* CATEGORIES */}
        <div className="categories">
          {["All", "Action", "Sci-Fi", "Drama"].map((item) => (
            <button
              key={item}
              className={category === item ? "category active" : "category"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* MOVIE CARDS */}
        <div className="movie-grid">

          {filteredMovies.map((movie) => (

            <div className="movie-card" key={movie.id}>

              <div className="poster">
                <img src={movie.image} alt={movie.title} />

                <div className="poster-hover">
                                    
                    <Link
                      to={`/movie/${movie.id}`}
                      className="card-play"
                      aria-label={`View ${movie.title}`}
                    >
                      <Play fill="currentColor" />
                    </Link>

                </div>

                <button
                  className="watchlist-button"
                  onClick={() => toggleWatchlist(movie.id)}
                  aria-label="Add to watchlist"
                >
                  {watchlist.includes(movie.id) ? (
                    <Check size={19} />
                  ) : (
                    <Plus size={19} />
                  )}
                </button>

                <span className="poster-rating">
                  ★ {movie.rating}
                </span>

              </div>

              <div className="movie-details">
                <h3>{movie.title}</h3>

                <p>
                  {movie.year} <span>•</span> {movie.genre}
                </p>
              </div>

            </div>

          ))}

        </div>

        {filteredMovies.length === 0 && (
          <div className="empty-state">
            <Film size={40} />
            <h3>No movies found</h3>
            <p>Try searching for another movie.</p>
          </div>
        )}

      </main>

      {/* WATCHLIST */}
      <section className="watchlist-section" id="watchlist">

        <div className="section-heading">
          <div>
            <p className="small-heading">YOUR PERSONAL COLLECTION</p>
            <h2>My Watchlist</h2>
          </div>

          <span className="movie-count">
            {watchlist.length} Saved
          </span>
        </div>

        {watchlist.length === 0 ? (
          <p className="empty-watchlist">
            Your watchlist is empty. Add movies using the + button.
          </p>
        ) : (
          <div className="movie-grid">
            {movies
              .filter((movie) => watchlist.includes(movie.id))
              .map((movie) => (
                <div className="movie-card" key={movie.id}>
                  <div className="poster">
                    <img src={movie.image} alt={movie.title} />
                  </div>
                  <div className="movie-details">
                    <h3>{movie.title}</h3>
                    <p>{movie.year} • {movie.genre}</p>
                    <button
                      className="remove-button"
                      onClick={() => toggleWatchlist(movie.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="logo">
          FRANK<span>FLIX</span>
        </div>

        <p>
          Your entertainment, your world.
        </p>

        <p className="copyright">
          © 2026 FrankFlix. Academic project.
        </p>
      </footer>

    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

