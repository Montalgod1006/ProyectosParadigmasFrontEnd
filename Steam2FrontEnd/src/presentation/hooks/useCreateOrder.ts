import { useMutation } from "@tanstack/react-query"
import type { ApiErrorResponse, ApiResponse, CreatePayPalOrderResponse, PurchaseResponse } from "../../infrastructure/interfaces"
import { createOrderAction } from "../../core/actions"

export const useCreateOrder = () => {
    return useMutation<ApiResponse<CreatePayPalOrderResponse>, ApiErrorResponse, PurchaseResponse>({
        mutationFn: (newPurchase) => createOrderAction(newPurchase)
    });
}