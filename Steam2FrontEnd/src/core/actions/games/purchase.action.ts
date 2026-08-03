import type { AxiosError } from "axios";
import { steamApi } from "../../api";
import type { ApiErrorResponse, ApiResponse, PurchaseResponse } from "../../../infrastructure/interfaces";

export const purchaseAction = async (newPurcharse: PurchaseResponse) : Promise<ApiResponse<PurchaseResponse>> => {
    try {
        const { data } = await steamApi.post<ApiResponse<PurchaseResponse>>('/api/purchase', newPurcharse);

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