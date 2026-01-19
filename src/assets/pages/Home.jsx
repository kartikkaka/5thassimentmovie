import MovieCard  from "../../components/Navigation";
import { useMovies } from "../hooks/useMovies";
import "./home.css";

const Home = ( ) => {
   const { data: movies, isLoading} = useMovies();

   if (isLoading) return <h2>movie loadinggg....</h2>;


   return (

    <div className="movie-grid">
        {movies.map((movie) => (
         <MovieCard key={movie.id} movie= {movie} />
        ))}
    </div>
   );
};

export default Home;