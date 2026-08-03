
export interface UserResponse {
    id:       string;
    userName: string;
    invoices: Invoice[];
}

export interface Invoice {
    userId:            string;
    invoiceDate:       Date;
    total:             number;
    id:                string;
    createdById:       null;
    createdDate:       Date;
    updateCreatedById: null;
    updateCreatedDate: Date;
}
