import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../../cart/services/cart.service';
import { Product } from '../../models/product.interface';
import { Category } from '../../models/category.interface';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ProductCardComponent],
    templateUrl: './product-list.component.html',
    styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
    private productService = inject(ProductService);
    private categoryService = inject(CategoryService);
    private cartService = inject(CartService);

    products = signal<Product[]>([]);
    categories = signal<Category[]>([]);
    loading = signal(false);
    error = signal<string | null>(null);
    
    searchTerm = '';
    selectedCategoryId = signal<number | null>(null);

    filteredProducts = computed(() => {
        let filtered = this.products();

        // Filter by category
        if (this.selectedCategoryId() !== null) {
            filtered = filtered.filter(p => p.categoryId === this.selectedCategoryId());
        }

        // Filter by search term
        if (this.searchTerm.trim()) {
            const term = this.searchTerm.toLowerCase().trim();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(term) ||
                p.description?.toLowerCase().includes(term) ||
                p.code.toLowerCase().includes(term)
            );
        }

        return filtered;
    });

    ngOnInit(): void {
        this.loadProducts();
        this.loadCategories();
    }

    private loadProducts(): void {
        this.loading.set(true);
        this.error.set(null);
        
        this.productService.getAll().subscribe({
            next: (response) => {
                if (response.isSuccess && response.data) {
                    this.products.set(response.data);
                } else {
                    this.error.set(response.message || 'Error al cargar productos');
                }
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Error al conectar con el servidor');
                this.loading.set(false);
            }
        });
    }

    private loadCategories(): void {
        this.categoryService.getAll().subscribe({
            next: (response) => {
                if (response.isSuccess && response.data) {
                    this.categories.set(response.data);
                }
            },
            error: (err) => {
                console.error('Error loading categories:', err);
            }
        });
    }

    selectCategory(categoryId: number | null): void {
        this.selectedCategoryId.set(categoryId);
    }

    onSearchChange(): void {
        // Trigger change detection for computed signal
    }

    handleAddToCart(product: Product): void {
        this.cartService.addToCart(product, 1);
        alert(`${product.name} agregado al carrito`);
    }
}
