import type { AxiosError } from "axios";
import { steamApi } from "../../api";
import type { ApiErrorResponse, ApiResponse,  PagedGamesResponse } from "../../../infrastructure/interfaces";

export const gamesAction = async () : Promise<ApiResponse<PagedGamesResponse>> => {
    try {
        const { data } = await steamApi.get<ApiResponse<PagedGamesResponse>>('/api/game');

        return data;
    } catch (error) {
        const apiError = error as AxiosError<ApiErrorResponse>;

        console.error(apiError);
        
        if (apiError.response) {
            throw new Error(apiError.response.data.message, apiError.cause);
        } else if (apiError.request){
            throw new Error("Error de Conexión", apiError.cause);
        } else {
            throw new Error("Error desconocido", apiError.cause);
        }
    }
}