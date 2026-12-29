import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order, OrderState } from '../../models/order.interface';

@Component({
    selector: 'app-order-list',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, DatePipe, RouterLink],
    templateUrl: './order-list.component.html',
    styleUrl: './order-list.component.css'
})
export class OrderListComponent implements OnInit {
    private orderService = inject(OrderService);

    orders = signal<Order[]>([]);
    loading = signal(false);
    error = signal<string | null>(null);

    OrderState = OrderState;

    ngOnInit(): void {
        this.loadOrders();
    }

    private loadOrders(): void {
        this.loading.set(true);
        this.error.set(null);

        this.orderService.getAll().subscribe({
            next: (response) => {
                if (response.isSuccess && response.data) {
                    this.orders.set(response.data);
                } else {
                    this.error.set(response.message || 'Error al cargar pedidos');
                }
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Error al conectar con el servidor');
                this.loading.set(false);
            }
        });
    }

    getOrderStateName(state: OrderState): string {
        return state === OrderState.Confirmed ? 'Confirmado' : 'Cancelado';
    }
}
