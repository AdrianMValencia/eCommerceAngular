import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
    selector: 'app-product-card',
    standalone: true,
    imports: [RouterLink, CurrencyPipe],
    templateUrl: './product-card.component.html',
    styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
    product = input.required<Product>();
    addToCart = output<Product>();

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'assets/images/no-image.png';
    }
}
