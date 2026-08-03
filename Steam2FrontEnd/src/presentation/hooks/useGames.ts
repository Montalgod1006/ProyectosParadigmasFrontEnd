import { useQuery } from "@tanstack/react-query"
import type { ApiErrorResponse, ApiResponse, PagedGamesResponse } from "../../infrastructure/interfaces";
import { gamesAction } from "../../core/actions";

export const useGames = () => {
    const {data, isLoading, error} = useQuery<ApiResponse<PagedGamesResponse>, ApiErrorResponse>({
        queryKey: ["game/list"],
        queryFn: () => gamesAction(),
    });

    return {
        data,
        isLoading,
        error
    }
}