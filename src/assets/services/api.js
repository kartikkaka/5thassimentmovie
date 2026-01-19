import axios from 'axios';

const api = axios.create({
    baseURL:  "https://backendapi-cwp7.onrender.com/api",

});


export const getMovies = async () => {
    const res = await api . get("/movies")
    return res.data.data;
};

export const toggleFavorite = async ({ id, isFinite}) => {
    const res = await api.put(`/movies/${id}/favorite`, { isFinite});
    return res.data.data;
};

export const getFavorites = async( ) => {
    const res =  await api.get("/movies/favorites");
    return res.data.data;
}
