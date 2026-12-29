
import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/layout/layout.component';

export const routes: Routes = [
	{
		path: '',
		component: LayoutComponent,
		children: [
			{
				path: '',
				redirectTo: 'products',
				pathMatch: 'full'
			},
			{
				path: 'products',
				loadComponent: () => import('./pages/products/components/product-list/product-list.component').then(m => m.ProductListComponent)
			},
			{
				path: 'products/:id',
				loadComponent: () => import('./pages/products/components/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
			},
			{
				path: 'cart',
				loadComponent: () => import('./pages/cart/components/cart/cart.component').then(m => m.CartComponent)
			},
			{
				path: 'checkout',
				loadComponent: () => import('./pages/checkout/components/checkout/checkout.component').then(m => m.CheckoutComponent)
			},
			{
				path: 'orders',
				loadComponent: () => import('./pages/orders/components/order-list/order-list.component').then(m => m.OrderListComponent)
			},
			{
				path: 'orders/success',
				loadComponent: () => import('./pages/orders/components/order-success/order-success.component').then(m => m.OrderSuccessComponent)
			}
		]
	}
];
