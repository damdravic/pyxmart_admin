import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { createProductForm } from '../../forms/product-form.factory';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ProductAdminDTO } from '../../models/product-admin-dto';
import { ProductService } from '../../services/product-service';
import { ProductImage } from '../../models/product-image';
import { CategoryService } from '../../../category/services/category-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-page',
  styleUrl: './product-page.css',
  templateUrl: './product-page.html',
})
export class ProductPage implements OnInit {




  saveProduct() {
    throw new Error('Method not implemented.');
  }


  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private fb = inject(FormBuilder);

  productForm = createProductForm(this.fb)
  categoryList = this.categoryService.getCatcoryList();

  id = this.route.snapshot.paramMap.get('id');
  productAdminDTO = signal<ProductAdminDTO | null>(null);
  errMessage = signal<string | null>(null);

  productImages = computed<ProductImage[]>(() =>
    this.productAdminDTO()?.productImages ?? []
  );

  mainImage = computed(() =>
    this.productImages().find(img => img.primary)
  );

  noPrimaryImages = computed(() =>
    this.productImages().filter(img => img.primary == false)
  )


  serverImagesPath = "http://localhost:8081/appImages/productImages/" + this.id + "/";

  ngOnInit(): void {

    if (this.id) {
      this.productService.getProductAdminDTOById(this.id).subscribe({
        next: response => {
          this.productAdminDTO.set(response.data.productAdminDTO);

          this.productForm.patchValue({
            productBase: response.data.productAdminDTO.product,
            financial: response.data.productAdminDTO.productFinancial,
            inventory: response.data.productAdminDTO.productInventory

          });


        },
        error: err => {
          this.errMessage.set(err.error.message);
        }
      })
    }
  }




}
