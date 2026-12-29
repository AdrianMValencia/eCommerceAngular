import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { BaseApiResponse } from '../../../shared/models/base-api-response.interface';
import { Category, CreateCategoryRequest, UpdateCategoryRequest } from '../models/category.interface';

@Injectable({
    providedIn: 'root'
})
export class CategoryService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.apiBackendUrl}/categories`;

    getAll(): Observable<BaseApiResponse<Category[]>> {
        return this.http.get<BaseApiResponse<Category[]>>(this.apiUrl);
    }

    getById(id: number): Observable<BaseApiResponse<Category>> {
        return this.http.get<BaseApiResponse<Category>>(`${this.apiUrl}/${id}`);
    }

    create(request: CreateCategoryRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.post<BaseApiResponse<boolean>>(this.apiUrl, request);
    }

    update(id: number, request: UpdateCategoryRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.put<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`, request);
    }

    delete(id: number): Observable<BaseApiResponse<boolean>> {
        return this.http.delete<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`);
    }
}
