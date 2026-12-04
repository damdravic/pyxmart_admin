export interface ProductInventoryRequest {

    warehouseId: number,
    quantity: number,
    reservedQuantity: number


}

export interface ProductInventory {

    product_id: number,
    warehouseId: number,
    quantity: number,
    reservedQuantity: number
}