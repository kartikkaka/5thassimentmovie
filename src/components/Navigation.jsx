import { Link } from "react-router-dom";
import { useToggleFavorite } from "../hooks/useMovies";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const { mutate } = useToggleFavorite();

  const handleFavorite = () => {
    mutate({ id: movie.id, isFavorite: !movie.isFavorite });
  };

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.posterUrl} alt={movie.title} />
      </Link>

      <h3>{movie.title}</h3>
      <p>{movie.genre} • {movie.releaseYear}</p>
      <p> {movie.rating.toFixed(1)}</p>

      <button
        className={movie.isFavorite ? "fav active" : "fav"}
        onClick={handleFavorite}
      >
        {movie.isFavorite ? "Remove Favorite" : "Add to Favorite"}
      </button>
    </div>
  );
};

export default MovieCard;
