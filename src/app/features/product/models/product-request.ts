import { Product } from "./product";
import { ProductFinancialRequest } from "./product-financial";
import { ProductImageRequest } from "./product-image";
import { ProductInventoryRequest } from "./product-inventory";

export interface ProductRequest {

    productBase: Product
    financial: ProductFinancialRequest;
    inventory: ProductInventoryRequest;


}

//product to send to BE for storing
export const initProductRequest: ProductRequest = {
    productBase: {
        name: "",
        mpnCode: "",
        sku: "",
        bareCode: "",
        slug: "",
        shortDescription: "",
        description: "",
        categoryId: 0,
        brandId: 0,
        status: "DRAFT",
        featured: false,

        metaTitle: "",
        metaDescription: "",
        metaKeywords: ""

    },


    financial: {
        purchasePrice: 0,
        sellingPrice: 0,
        vatRateId: 1,
    },

    inventory: {
        warehouseId: 0,
        quantity: 0,
        reservedQuantity: 0
    }

}