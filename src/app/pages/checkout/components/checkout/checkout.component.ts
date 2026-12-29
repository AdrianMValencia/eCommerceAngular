import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../cart/services/cart.service';
import { OrderService } from '../../../orders/services/order.service';
import { CreateOrderRequest } from '../../../orders/models/order.interface';

@Component({
    selector: 'app-checkout',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, RouterLink, FormsModule],
    templateUrl: './checkout.component.html',
    styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
    private cartService = inject(CartService);
    private orderService = inject(OrderService);
    private router = inject(Router);

    items = this.cartService.items;
    total = this.cartService.total;
    
    userId: number = 1; // Default value, in real app would come from auth
    orderNotes: string = '';
    processing = signal(false);
    error = signal<string | null>(null);

    ngOnInit(): void {
        if (this.items().length === 0) {
            // Cart is empty, maybe redirect or show message
        }
    }

    submitOrder(): void {
        if (this.items().length === 0) {
            this.error.set('El carrito está vacío');
            return;
        }

        this.processing.set(true);
        this.error.set(null);

        const orderRequest: CreateOrderRequest = {
            userId: this.userId,
            orderDetails: this.items().map(item => ({
                productId: item.product.id,
                quantity: item.quantity,
                price: item.product.price
            }))
        };

        this.orderService.create(orderRequest).subscribe({
            next: (response) => {
                if (response.isSuccess) {
                    this.cartService.clearCart();
                    this.router.navigate(['/orders/success']);
                } else {
                    this.error.set(response.message || 'Error al crear la orden');
                }
                this.processing.set(false);
            },
            error: (err) => {
                this.error.set('Error al procesar el pedido. Inténtalo de nuevo.');
                this.processing.set(false);
            }
        });
    }

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'assets/images/no-image.png';
    }
}
