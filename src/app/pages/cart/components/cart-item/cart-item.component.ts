import { Component, input, output } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartItem } from '../../models/cart.interface';

@Component({
    selector: 'app-cart-item',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, RouterLink],
    templateUrl: './cart-item.component.html',
    styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
    item = input.required<CartItem>();
    increaseQuantity = output<CartItem>();
    decreaseQuantity = output<CartItem>();
    updateQuantity = output<{item: CartItem, quantity: number}>();
    removeItem = output<CartItem>();

    onQuantityChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        const quantity = parseInt(input.value, 10);
        if (!isNaN(quantity) && quantity > 0) {
            this.updateQuantity.emit({ item: this.item(), quantity });
        }
    }

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'assets/images/no-image.png';
    }
}
