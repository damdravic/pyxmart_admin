export interface Product {
    id?:number,
    name:string ,
    mpnCode: string;
    sku : string;
    bareCode : string;
    slug : string;
    shortDescription: string;
    description: string;
    categoryId: number | null;
    brandId: number | null;
    status: string;
    featured: boolean;

    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;

    createdAt ?: string;
    updateAt ?: string; 
    publishedAt ?: string;
}