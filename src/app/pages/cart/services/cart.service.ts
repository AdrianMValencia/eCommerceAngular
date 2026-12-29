import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem } from '../models/cart.interface';
import { Product } from '../../products/models/product.interface';

const CART_STORAGE_KEY = 'ecommerce_cart';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = signal<CartItem[]>(this.loadCartFromStorage());

    // Computed signals for cart state
    items = this.cartItems.asReadonly();
    
    itemCount = computed(() => 
        this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
    );
    
    total = computed(() => 
        this.cartItems().reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
    );

    constructor() {
        // Auto-save to localStorage when cart changes
        effect(() => {
            const items = this.cartItems();
            this.saveCartToStorage(items);
        });
    }

    addToCart(product: Product, quantity: number = 1): void {
        const currentItems = [...this.cartItems()];
        const existingItemIndex = currentItems.findIndex(
            item => item.product.id === product.id
        );

        if (existingItemIndex >= 0) {
            // Update quantity if product already exists
            currentItems[existingItemIndex] = {
                ...currentItems[existingItemIndex],
                quantity: currentItems[existingItemIndex].quantity + quantity
            };
        } else {
            // Add new item
            currentItems.push({ product, quantity });
        }

        this.cartItems.set(currentItems);
    }

    updateQuantity(productId: number, quantity: number): void {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const currentItems = [...this.cartItems()];
        const itemIndex = currentItems.findIndex(
            item => item.product.id === productId
        );

        if (itemIndex >= 0) {
            currentItems[itemIndex] = {
                ...currentItems[itemIndex],
                quantity
            };
            this.cartItems.set(currentItems);
        }
    }

    removeFromCart(productId: number): void {
        const currentItems = this.cartItems().filter(
            item => item.product.id !== productId
        );
        this.cartItems.set(currentItems);
    }

    clearCart(): void {
        this.cartItems.set([]);
    }

    isInCart(productId: number): boolean {
        return this.cartItems().some(item => item.product.id === productId);
    }

    getItemQuantity(productId: number): number {
        const item = this.cartItems().find(item => item.product.id === productId);
        return item ? item.quantity : 0;
    }

    private loadCartFromStorage(): CartItem[] {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveCartToStorage(items: CartItem[]): void {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.error('Error saving cart to localStorage:', error);
        }
    }
}
