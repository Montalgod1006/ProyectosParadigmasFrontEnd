import type { AxiosError } from "axios";
import { steamApi } from "../../api";
import type { ApiErrorResponse, ApiResponse, UserResponse  } from "../../../infrastructure/interfaces";

export const userAction = async () : Promise<ApiResponse<UserResponse>> => {
    try {
        const { data } = await steamApi.get<ApiResponse<UserResponse>>('user/40ced46f-6c41-4827-9c56-a4ab8636e2c4');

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