import {useParams, link} from "react-router-dom"
import{ useMovie, useToggleFavorite} from "../hooks/useMovies";
import "./Details.css";

const Details = () => {
    const {id} = useParamsI();
    const {data: movie, isLoading} = useMovie(id);
    const {mutate} = useToggleFavorite();
}

if (isLoading) return <h3>lodinggg.....</h3>;

return(
    <div className="details">
        <img src={"movie.posterUrl"} alt= {movie.title} />
      <div>

        <h2>{movie.title}</h2>,
        <p>{movie.description}</p>,
        <p><b>Director</b>{movie.director}</p>,
        <p></p>,

         <button onClick={() => 
          mutate ({ id: movie.id, isFavorite: !movie.isFavorite})
         }>
            {movie.isFavorite ? "Remove Favorite " : "Add Favorite"}

         </button>,
         <br />
         <link to ="/" >- Bact to the home</link>
      </div>
  </div>

         
)