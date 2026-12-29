import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { BaseApiResponse } from '../../../shared/models/base-api-response.interface';
import { Product, CreateProductRequest, UpdateProductRequest } from '../models/product.interface';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.apiBackendUrl}/products`;

    getAll(): Observable<BaseApiResponse<Product[]>> {
        return this.http.get<BaseApiResponse<Product[]>>(this.apiUrl);
    }

    getById(id: number): Observable<BaseApiResponse<Product>> {
        return this.http.get<BaseApiResponse<Product>>(`${this.apiUrl}/${id}`);
    }

    create(request: CreateProductRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.post<BaseApiResponse<boolean>>(this.apiUrl, request);
    }

    update(id: number, request: UpdateProductRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.put<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`, request);
    }

    delete(id: number): Observable<BaseApiResponse<boolean>> {
        return this.http.delete<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`);
    }
}
