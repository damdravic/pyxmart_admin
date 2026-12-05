import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ProductAdminDTO } from '../models/product-admin-dto';
import { HttpResponse } from '../../../core/interfaces/httpResponse';
import { ProductRequest } from '../models/product-request';

@Service()
export class ProductService {
    
    getProductAdminDTOById(id: string) {
      return this.http.get<HttpResponse<{productAdminDTO : ProductAdminDTO}>>(
        `${this.server}/admin/product/getProductAdminDTOById/${id}`,{withCredentials: true}
      )
    }

    
    private server =  environment.apiUrl;
    private http = inject(HttpClient);









    createNewProduct(productRequest : ProductRequest,images : File[]) {
      const productFormData = this.getFormDataProduct(productRequest,images);
      return  this.http.post<HttpResponse<{productRequest : ProductRequest}>>(
            `${this.server}/admin/product/new` , productFormData  , {withCredentials : true}
        )
    }

    saveNewProductImages(productId: Number, images : File[]){
      const newImagesFormData = new FormData();

       newImagesFormData.append('productId',productId.toString());

      images.forEach(image => {
        newImagesFormData.append('images',image)
      })

      this.http.post<void>(
        `${this.server}/admin/product/addNewImages`,newImagesFormData,{withCredentials : true}
      )

    }




    getFormDataProduct(productRequest: ProductRequest , images : File[]) {
      const formData = new FormData();
      formData.append(
        'productRequestDTO',
        new Blob(
            [JSON.stringify(productRequest)],
            {type: 'application/json'}
        )
      )

      images.forEach(image => {
        formData.append('images',image)
      })

      return formData;
    }


    getAll(){
        return this.http.get<HttpResponse<{ productsAdminDTO : ProductAdminDTO[] }>>(
            `${this.server}/admin/product/getAll`, {withCredentials : true }
        )
    }
   
    deleteImageById(imageId: number) {
      return this.http.delete<void>(
        `${this.server}/admin/product/deleteProductImageById/${imageId}`, {withCredentials : true}
      )
     
    }








}

