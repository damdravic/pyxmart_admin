import { Component, input } from '@angular/core';
import { ProductAdminDTO } from '../../models/product-admin-dto'
import { ProductImage } from '../../models/product-image';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product-card-a',
  styleUrl: './product-card-a.css',
  templateUrl: './product-card-a.html',
})
export class ProductCardA {


  productDTO = input.required<ProductAdminDTO>();



  getMainImageUrl(productImages: ProductImage[]): string {

    const productImage: ProductImage | undefined = productImages.find(p => p.primary == true);

    if (productImage == undefined) {
      return "ceva generic"

    }
    return productImage?.imageUrl ?? "CEVA GENERIC";
  }

}

