import { Product } from "./product"
import { ProductFinancial } from "./product-financial";

import { ProductImage } from "./product-image";
import { ProductInventory } from "./product-inventory"

export interface ProductAdminDTO{
    
product : Product,
productFinancial : ProductFinancial,
productInventory : ProductInventory
productImages:ProductImage[]; 
} 


