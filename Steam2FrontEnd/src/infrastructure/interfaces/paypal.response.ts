export interface CreatePayPalOrderResponse {
    payPalOrderId: string;
}

export interface CapturePurchaseRequest {
    orderId: string;
    userId: string;
    gameIds: string[];
}

export interface InvoiceDetailResponse {
    id: string;
    invoiceId: string;
    gameId: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

export interface InvoiceResponse {
    id: string;
    userId: string;
    invoiceDate: string;
    total: number;
    details: InvoiceDetailResponse[];
}