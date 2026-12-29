import { Component, inject, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart.interface';
import { CartItemComponent } from '../cart-item/cart-item.component';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, RouterLink, CartItemComponent],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css'
})
export class CartComponent {
    private cartService = inject(CartService);
    private router = inject(Router);

    items = this.cartService.items;
    itemCount = this.cartService.itemCount;
    total = this.cartService.total;
    
    subtotal = computed(() => this.total());

    handleIncreaseQuantity(item: CartItem): void {
        this.cartService.updateQuantity(
            item.product.id, 
            item.quantity + 1
        );
    }

    handleDecreaseQuantity(item: CartItem): void {
        if (item.quantity > 1) {
            this.cartService.updateQuantity(
                item.product.id, 
                item.quantity - 1
            );
        }
    }

    handleUpdateQuantity(event: {item: CartItem, quantity: number}): void {
        this.cartService.updateQuantity(
            event.item.product.id, 
            event.quantity
        );
    }

    handleRemoveItem(item: CartItem): void {
        if (confirm(`¿Eliminar ${item.product.name} del carrito?`)) {
            this.cartService.removeFromCart(item.product.id);
        }
    }

    clearCart(): void {
        if (confirm('¿Vaciar todo el carrito?')) {
            this.cartService.clearCart();
        }
    }

    proceedToCheckout(): void {
        this.router.navigate(['/checkout']);
    }
}
