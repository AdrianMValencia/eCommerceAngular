import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../../cart/services/cart.service';
import { Product } from '../../models/product.interface';

@Component({
    selector: 'app-product-detail',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, RouterLink],
    templateUrl: './product-detail.component.html',
    styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private productService = inject(ProductService);
    private cartService = inject(CartService);

    product = signal<Product | null>(null);
    loading = signal(false);
    error = signal<string | null>(null);
    quantity = signal(1);
    isInCart = signal(false);

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadProduct(+id);
        }
    }

    private loadProduct(id: number): void {
        this.loading.set(true);
        this.error.set(null);

        this.productService.getById(id).subscribe({
            next: (response) => {
                if (response.isSuccess && response.data) {
                    this.product.set(response.data);
                    this.isInCart.set(this.cartService.isInCart(response.data.id));
                } else {
                    this.error.set('Producto no encontrado');
                }
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Error al cargar el producto');
                this.loading.set(false);
            }
        });
    }

    increaseQuantity(): void {
        this.quantity.update(q => q + 1);
    }

    decreaseQuantity(): void {
        this.quantity.update(q => Math.max(1, q - 1));
    }

    addToCart(): void {
        const prod = this.product();
        if (prod) {
            this.cartService.addToCart(prod, this.quantity());
            this.isInCart.set(true);
            alert(`${prod.name} agregado al carrito (${this.quantity()} unidad${this.quantity() > 1 ? 'es' : ''})`);
        }
    }

    goBack(): void {
        this.router.navigate(['/products']);
    }

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'assets/images/no-image.png';
    }
}
