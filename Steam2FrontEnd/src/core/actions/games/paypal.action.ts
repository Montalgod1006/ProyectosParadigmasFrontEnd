import type { AxiosError } from "axios";
import { steamApi } from "../../api";
import type {
    ApiErrorResponse,
    ApiResponse,
    CapturePurchaseRequest,
    CreatePayPalOrderResponse,
    InvoiceResponse,
    PurchaseResponse,
} from "../../../infrastructure/interfaces";

const handleAxiosError = (error: unknown): never => {
    const apiError = error as AxiosError<ApiErrorResponse>;

    console.error(apiError);

    if (apiError.response) {
        throw new Error(apiError.response.data.message, apiError.cause);
    } else if (apiError.request) {
        throw new Error("Error de Conexión", apiError.cause);
    } else {
        throw new Error("Error desconocido", apiError.cause);
    }
}

export const createOrderAction = async (
    newPurchase: PurchaseResponse
): Promise<ApiResponse<CreatePayPalOrderResponse>> => {
    try {
        const { data } = await steamApi.post<ApiResponse<CreatePayPalOrderResponse>>(
            "/api/purchase/create-order",
            newPurchase
        );

        return data;
    } catch (error) {
        return handleAxiosError(error);
    }
}

export const captureOrderAction = async (
    capturePurchase: CapturePurchaseRequest
): Promise<ApiResponse<InvoiceResponse>> => {
    try {
        const { data } = await steamApi.post<ApiResponse<InvoiceResponse>>(
            "/api/purchase/capture-order",
            capturePurchase
        );

        return data;
    } catch (error) {
        return handleAxiosError(error);
    }
}