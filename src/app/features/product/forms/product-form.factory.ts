import { FormBuilder, Validators } from "@angular/forms";

export function createProductForm(fb: FormBuilder) {
    return fb.group({

        productBase: fb.group({
            name: fb.nonNullable.control('', Validators.required),
            mpnCode: fb.nonNullable.control('', Validators.required),
            sku: fb.nonNullable.control('', Validators.required),
            bareCode: fb.nonNullable.control(''),
            slug: fb.nonNullable.control('', Validators.required),
            shortDescription: fb.nonNullable.control(''),
            description:fb.nonNullable.control(''),
            categoryId: fb.control<number | null>(null ,Validators.required),
            brandId: fb.control<number | null>(null ,Validators.required),
            status: fb.nonNullable.control('DRAFT'),
            featured: fb.nonNullable.control(false),
            metaTitle: fb.nonNullable.control(''),
            metaDescription: fb.nonNullable.control(''),
            metaKeywords: fb.nonNullable.control(''),
        }),

        financial: fb.group({
            purchasePrice:  fb.control<number | null>(null),
            sellingPrice:  fb.control<number | null>(null ,Validators.required),
            vatRateId:  fb.control<number | null>(null ,Validators.required),
        }),
        inventory: fb.group({
            warehouseId: fb.nonNullable.control(0,Validators.required),
            quantity: fb.nonNullable.control(0,Validators.required),
            reservedQuantity: fb.nonNullable.control(0)
        })

    })

}