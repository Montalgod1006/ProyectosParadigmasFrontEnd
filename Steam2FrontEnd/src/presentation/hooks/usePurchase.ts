import { useMutation } from "@tanstack/react-query"
import type { ApiErrorResponse, ApiResponse, PurchaseResponse } from "../../infrastructure/interfaces";
import { purchaseAction } from "../../core/actions";
export const usePurchase = () => {
    return useMutation<ApiResponse<PurchaseResponse>, ApiErrorResponse, PurchaseResponse>({
        mutationFn: (newPurcharse) => purchaseAction(newPurcharse),
    });


}