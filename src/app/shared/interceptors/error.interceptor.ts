import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            let errorMessage = '';

            if (error.error instanceof ErrorEvent) {
                // Client-side error
                errorMessage = `Error: ${error.error.message}`;
            } else {
                // Server-side error
                if (error.status === 0) {
                    errorMessage = 'No se puede conectar al servidor. Verifique su conexión.';
                } else if (error.status === 404) {
                    errorMessage = 'Recurso no encontrado.';
                } else if (error.status === 500) {
                    errorMessage = 'Error interno del servidor.';
                } else if (error.error?.message) {
                    errorMessage = error.error.message;
                } else {
                    errorMessage = `Error ${error.status}: ${error.message}`;
                }
            }

            console.error('HTTP Error:', {
                status: error.status,
                message: errorMessage,
                error: error
            });

            return throwError(() => ({
                status: error.status,
                message: errorMessage,
                originalError: error
            }));
        })
    );
};
