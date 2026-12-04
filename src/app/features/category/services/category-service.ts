import { HttpClient } from '@angular/common/http';
import { inject, Service, signal, Signal } from '@angular/core';
import { HttpResponse } from '../../../core/interfaces/httpResponse';
import { environment } from '../../../../environments/environment';
import { Category } from '../models/category';
import { tap } from 'rxjs/operators';


@Service()
export class CategoryService {


    private server = environment.apiUrl;
    private http = inject(HttpClient);
    private categoryListSig = signal<Category[]>([]);
 

    getCatcoryList() {
        if(this.categoryListSig().length === 0 ){
            this.loadAllCategories().subscribe();
        }

        return this.categoryListSig.asReadonly();
    }


    addCategory(category: Category) {
        return this.http.post<HttpResponse<{ category: Category }>>(
            `${this.server}/admin/category/addCategory`, category, { withCredentials: true }
        )
    }

    editCategory(category :Category ){
        return this.http.post<HttpResponse<{category : Category}>>(
              `${this.server}/admin/category/editCategory`,category, {withCredentials: true}
        )
    }

    loadAllCategories(){
        return this.http.get<HttpResponse<{categories : Category[]}>>(
            `${this.server}/admin/category/getAllCategories`,{withCredentials : true}
        ).pipe(
            tap(response => {
                this.categoryListSig.set(response.data.categories)
            })
        )
    }
}
