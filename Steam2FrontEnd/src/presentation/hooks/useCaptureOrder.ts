import { useMutation } from "@tanstack/react-query";
import type { ApiErrorResponse, ApiResponse, CapturePurchaseRequest, InvoiceResponse } from "../../infrastructure/interfaces";
import { captureOrderAction } from "../../core/actions";

export const useCaptureOrder = () => {
    return useMutation<ApiResponse<InvoiceResponse>, ApiErrorResponse, CapturePurchaseRequest>({
        mutationFn: (capturePurchase) => captureOrderAction(capturePurchase),
    });
}
