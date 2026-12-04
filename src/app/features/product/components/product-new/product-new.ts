import { Component, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';

import { ProductService } from '../../services/product-service';
import { initProductRequest, ProductRequest } from '../../models/product-request';
import { CategoryService } from '../../../category/services/category-service';
import { error } from 'console';
import { Category } from '../../../category/models/category';
import { createProductForm } from '../../forms/product-form.factory';

@Component({
  imports: [FormsModule, ReactiveFormsModule],
  selector: 'app-product-new',
  styleUrl: './product-new.css',
  templateUrl: './product-new.html',
})
export class ProductNew implements OnInit {

  private fb = inject(FormBuilder);
  productForm = createProductForm(this.fb);

  selectedImages = signal<File[]>([]);

  productRequest: ProductRequest = initProductRequest;


  private productService = inject(ProductService)
  private categoryService = inject(CategoryService)
  allCategories = this.categoryService.getCatcoryList();


  ngOnInit(): void { }


  onImagesSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files) {
      this.selectedImages.set([
        ...this.selectedImages(),
        ...Array.from(input.files)
      ])
    }



  }



  saveProductRequest() {
    if (this.productForm.invalid) {
      this.debugForm(this.productForm)
      return;
    }

    this.productRequest = this.productForm.getRawValue();
    this.productService.createNewProduct(this.productRequest, this.selectedImages()).subscribe();

  }



  debugForm(form: FormGroup, parent = '') {
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      const path = parent ? `${parent}.${key}` : key;

      if (control instanceof FormGroup) {
        this.debugForm(control, path);
      } else if (control instanceof FormArray) {
        console.log(path, 'FormArray', control.errors);
      } else if (control?.invalid) {
        console.log('INVALID:', path, {
          value: control.value,
          errors: control.errors
        });
      }
    });
  }




}
