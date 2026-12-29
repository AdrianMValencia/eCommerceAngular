import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiResponse } from '../../../shared/models/base-api-response.interface';
import { User, CreateUserRequest } from '../models/user.interface';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.apiBackendUrl}/users`;

    getById(userId: number): Observable<BaseApiResponse<User>> {
        return this.http.get<BaseApiResponse<User>>(`${this.apiUrl}/${userId}`);
    }

    getByEmail(email: string): Observable<BaseApiResponse<User>> {
        return this.http.get<BaseApiResponse<User>>(`${this.apiUrl}/by-email/${email}`);
    }

    create(request: CreateUserRequest): Observable<BaseApiResponse<boolean>> {
        return this.http.post<BaseApiResponse<boolean>>(this.apiUrl, request);
    }
}
