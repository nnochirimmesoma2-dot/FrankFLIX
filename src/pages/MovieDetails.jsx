import React from "react";
import { useParams, Link } from "react-router-dom";
import { Play, ArrowLeft, Star } from "lucide-react";
import "./MovieDetails.css";

const sampleMovies = [
  {
    id: "1",
    title: "The Dark Knight",
    year: 2008,
    genre: "Action / Crime",
    rating: "9.0",
    description:
      "Batman faces his greatest challenge when the Joker brings chaos to Gotham City. A thrilling story of courage, sacrifice and justice.",
    image:
      "https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: "2",
    title: "Inception",
    year: 2010,
    genre: "Science Fiction",
    rating: "8.8",
    description:
      "A skilled thief enters people's dreams to steal secrets. He is given one final mission that could change his life.",
    image:
      "https://image.tmdb.org/t/p/w780/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  },
  {
    id: "3",
    title: "Interstellar",
    year: 2014,
    genre: "Science Fiction",
    rating: "8.7",
    description:
      "A team of explorers travels beyond this galaxy to discover a future for humanity.",
    image:
      "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: "4",
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action / Adventure",
    rating: "8.4",
    description:
      "The Avengers unite for one final mission to restore what was lost and save the universe.",
    image:
      "https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    id: "5",
    title: "Joker",
    year: 2019,
    genre: "Drama / Thriller",
    rating: "8.4",
    description:
      "A struggling comedian faces a series of difficult experiences that change his life.",
    image:
      "https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: "6",
    title: "Spider-Man",
    year: 2021,
    genre: "Action / Adventure",
    rating: "8.2",
    description:
      "A young hero faces new challenges when his identity becomes known to the world.",
    image:
      "https://image.tmdb.org/t/p/w780/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  },
];

function MovieDetails() {
  const { id } = useParams();

  const movie = sampleMovies.find(
    (item) => item.id === id
  );

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h2>Movie not found</h2>
        <Link to="/">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <div
        className="details-background"
        style={{
          backgroundImage: `linear-gradient(90deg, #08090e 15%, rgba(8,9,14,.75)), url(${movie.image})`,
        }}
      />

      <div className="details-content">

        <Link to="/" className="back-link">
          <ArrowLeft size={19} />
          Back to Home
        </Link>

        <div className="details-layout">

          <img
            src={movie.image}
            alt={movie.title}
            className="details-poster"
          />

          <div className="details-info">

            <p className="details-label">
              FRANKFLIX MOVIE COLLECTION
            </p>

            <h1>{movie.title}</h1>

            <div className="details-meta">
              <span>{movie.year}</span>
              <span>{movie.genre}</span>
              <span>
                <Star size={15} fill="#ffc107" color="#ffc107" />
                {movie.rating}
              </span>
            </div>

            <p className="details-description">
              {movie.description}
            </p>

            <h3>About this movie</h3>

            <p className="details-description">
              Enjoy this movie experience on FrankFlix.
              This page demonstrates movie information
              and video playback functionality.
            </p>

            <a href="#video-player" className="watch-now">
              <Play size={19} fill="white" />
              Watch Movie
            </a>

          </div>
        </div>

        <section className="video-section" id="video-player">
          <h2>Now Playing</h2>

          <video
            controls
            className="video-player"
            poster={movie.image}
          >
            <source
              src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
              type="video/mp4"
            />
            Your browser does not support video playback.
          </video>

          <p className="video-note">
            This is a sample demonstration video.
            Actual licensed movie videos will be added later.
          </p>
        </section>

      </div>
    </div>
  );
}

export default MovieDetails;
