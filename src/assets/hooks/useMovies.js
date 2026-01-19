import { useQuery, useMUtation, useQueryClient, useQueryClient, QueryClient} from '@tanstack/react-query';

import{
    getMovies,
    getMoviesById,
    toggleFavorite,
    getFavorites,
} from "../services/api";

export const useMovies = () => {
    return useQuery({
        queryKey:["movies"],
        queryFn:getMovies,
    });
};

export const useMovie = (id) => {
    return useQuery({
        queryKey:["movie", id],
        queryFn: () => getMoviesById(id),
        enabled: !!id,
    });

};

export const usetoggleFavorite = () => {
    const useQueryClient = useQueryClient();

    return useMUtation({
        mutationFn: toggleFavorite,
        onSuccess: () =>{
            QueryClient.invalidateQueries(["movies"])
            QueryClient.invalidateQueries(["Favorites"])

        },
    });

};