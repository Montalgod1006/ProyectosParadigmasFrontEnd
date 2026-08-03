import type { AxiosError } from "axios";
import { steamApi } from "../../api";
import type { ApiErrorResponse, ApiResponse, UserResponse  } from "../../../infrastructure/interfaces";

export const userAction = async () : Promise<ApiResponse<UserResponse>> => {
    try {
        const { data } = await steamApi.get<ApiResponse<UserResponse>>('user/a897082c-fe38-44c5-8a55-97cd663040cb');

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