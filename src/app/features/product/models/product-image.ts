export interface ProductImageRequest {
    
    imageUrl: string,
    altText: string,
    sortOrder: number,
    primary: boolean

}

export interface ProductImage {

    id ?: number,
    productId: number,
    imageUrl: string,
    altText: string,
    sortOrder: number,
    primary: boolean

}