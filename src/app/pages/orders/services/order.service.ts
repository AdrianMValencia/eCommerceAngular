import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { BaseApiResponse } from '../../../shared/models/base-api-response.interface';
import { Order, CreateOrderRequest, UpdateOrderRequest, UpdateOrderStateRequest } from '../models/order.interface';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.apiBackendUrl}/orders`;

    getAll(): Observable<BaseApiResponse<Order[]>> {
        return this.http.get<BaseApiResponse<Order[]>>(this.apiUrl);
    }

    getById(id: number): Observable<BaseApiResponse<Order>> {
        return this.http.get<BaseApiResponse<Order>>(`${this.apiUrl}/${id}`);
    }

    create(request: CreateOrderRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.post<BaseApiResponse<boolean>>(this.apiUrl, request);
    }

    update(id: number, request: UpdateOrderRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.put<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`, request);
    }

    updateState(id: number, request: UpdateOrderStateRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.put<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}/state`, request);
    }

    delete(id: number): Observable<BaseApiResponse<boolean>> {
        return this.http.delete<BaseApiResponse<boolean>>(`${this.apiUrl}/${id}`);
    }
}
