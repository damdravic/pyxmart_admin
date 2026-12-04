export interface ProductFinancialRequest {
    purchasePrice : number |null;
    sellingPrice : number | null;
    vatRateId : number | null;
}

export interface ProductFinancial {
    product_id: number;
    purchasePrice: number;
    sellingPrice: number;
    vatRateId: number;
}