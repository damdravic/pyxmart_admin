import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { createProductForm } from '../../forms/product-form.factory';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ProductAdminDTO } from '../../models/product-admin-dto';
import { ProductService } from '../../services/product-service';
import { ProductImage } from '../../models/product-image';
import { CategoryService } from '../../../category/services/category-service';
import { ProductRequest } from '../../models/product-request';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-page',
  styleUrl: './product-page.css',
  templateUrl: './product-page.html',
})
export class ProductPage implements OnInit {


  //Services and modules
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private fb = inject(FormBuilder);


  //generals
  productForm = createProductForm(this.fb)
  categoryList = this.categoryService.getCatcoryList();
  id = this.route.snapshot.paramMap.get('id');
  errMessage = signal<string | null>(null);
  infoMessage = signal<string | null>(null);
  serverImagesPath = "http://localhost:8081/appImages/productImages/" + this.id + "/";


  //ProductAdminDTO - product getted from BE to display and edit 
  productAdminDTO = signal<ProductAdminDTO | null>(null);
  productImages = computed<ProductImage[]>(() =>
    this.productAdminDTO()?.productImages ?? []
  );
  mainImage = computed(() =>
    this.productImages().find(img => img.primary)
  );
  noPrimaryImages = computed(() =>
    this.productImages().filter(img => img.primary == false)
  )

  //ProductRequest - product edited and created to send to BE to edit in DB
  productRequest = signal<ProductRequest | null>(null);
  selectedImages = signal<File[] | null>(null);
  deletedImagesIds = signal<Number[] | null>(null);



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

  deleteImage(imageId: number) {
    this.productService.deleteImageById(imageId).subscribe({
      next: () => {
           this.infoMessage.set("Image was deleted")
      },
      error: (err) => {
          this.errMessage.set(err.error.message);
      } 
    })
  }


  saveNewProductImages(event : Event,productId : number){
    const input = event.target as HTMLInputElement
    const images : File[] = [];
    if(input.files){
    const images = Array.from(input.files);
    }
    this.productService.saveNewProductImages(productId,images);

    
  }

  changeImage() {
    //TODO : create this method ...select new image and change it 

  }
  editProduct() {

    this.productRequest.set(this.productForm.getRawValue())



  }




}
