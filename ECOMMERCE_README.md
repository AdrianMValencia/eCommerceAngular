# 🛒 eCommerce Angular Application

[![Angular](https://img.shields.io/badge/Angular-21-red)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![.NET](https://img.shields.io/badge/.NET-10-purple)](https://dotnet.microsoft.com/)

A modern, full-featured eCommerce application built with Angular 21 (standalone components) that consumes a .NET 10 API with CQRS architecture.

## 🚀 Features

### 📦 Product Management
- ✅ Browse product catalog with search and filters
- ✅ Filter products by category
- ✅ View detailed product information
- ✅ Product images with fallback support

### 🛍️ Shopping Cart
- ✅ Add/remove products to cart
- ✅ Update product quantities
- ✅ Real-time cart total calculation
- ✅ Persistent cart storage (localStorage)
- ✅ Cart state management with Signals
- ✅ Cart badge indicator in navigation

### 💳 Checkout & Orders
- ✅ Complete checkout process
- ✅ Order creation with multiple items
- ✅ Order confirmation page
- ✅ View order history
- ✅ Order status tracking (Confirmed/Cancelled)

### 🎨 UI/UX
- ✅ Modern, responsive design
- ✅ Mobile-friendly layout
- ✅ Loading states and error handling
- ✅ Smooth transitions and hover effects
- ✅ Sticky navigation with cart count

## 🏗️ Architecture

### Tech Stack
- **Framework:** Angular 21
- **Language:** TypeScript 5.x
- **State Management:** Angular Signals
- **HTTP Client:** Angular HttpClient
- **Routing:** Angular Router with lazy loading
- **Styling:** Pure CSS (no framework dependencies)

### Project Structure
```
src/
├── app/
│   ├── pages/                      # Feature pages
│   │   ├── products/
│   │   │   ├── components/         # Product-specific components
│   │   │   ├── product-list.component.ts
│   │   │   └── product-detail.component.ts
│   │   ├── cart/
│   │   │   ├── components/         # Cart-specific components
│   │   │   └── cart.component.ts
│   │   ├── checkout/
│   │   │   └── checkout.component.ts
│   │   └── orders/
│   │       ├── order-list.component.ts
│   │       └── order-success.component.ts
│   ├── shared/
│   │   ├── components/             # Reusable components
│   │   ├── services/               # API and business services
│   │   │   ├── product.service.ts
│   │   │   ├── category.service.ts
│   │   │   ├── order.service.ts
│   │   │   ├── user.service.ts
│   │   │   └── cart.service.ts
│   │   ├── models/                 # TypeScript interfaces
│   │   │   ├── product.interface.ts
│   │   │   ├── category.interface.ts
│   │   │   ├── order.interface.ts
│   │   │   ├── user.interface.ts
│   │   │   ├── cart.interface.ts
│   │   │   └── base-api-response.interface.ts
│   │   ├── interceptors/           # HTTP interceptors
│   │   │   └── error.interceptor.ts
│   │   └── layout/                 # App layout
│   │       └── layout.component.ts
│   ├── app.config.ts               # App configuration
│   └── app.routes.ts               # Route definitions
├── environments/
│   ├── environment.ts              # Development config
│   └── environment.prod.ts         # Production config
└── main.ts
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 21+
- .NET 10 API running (default: https://localhost:7282)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eCommerceAngular
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API URL**
   
   Update the API URL in `src/environments/environment.ts`:
   ```typescript
   export const environment = {
       apiBackendUrl: "https://localhost:7282/api"
   };
   ```

4. **Start development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open browser**
   
   Navigate to `http://localhost:4200/`

## 📡 API Integration

### Endpoints Consumed

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

#### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

#### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/{id}` - Update order
- `PUT /api/orders/{id}/state` - Update order state
- `DELETE /api/orders/{id}` - Delete order

#### Users
- `GET /api/users/{userId}` - Get user by ID
- `GET /api/users/by-email/{email}` - Get user by email
- `POST /api/users` - Create user

### Response Format
All API responses follow this structure:
```typescript
{
  isSuccess: boolean;
  data: T | null;
  message: string;
  errors?: BaseError[] | null;
}
```

## 🎯 Key Features Implementation

### 1. State Management with Signals
The cart service uses Angular Signals for reactive state management:
```typescript
// Cart state
private cartItems = signal<CartItem[]>([]);

// Computed values
itemCount = computed(() => 
  this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
);

total = computed(() => 
  this.cartItems().reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
);
```

### 2. localStorage Persistence
Cart data persists across browser sessions:
```typescript
constructor() {
  effect(() => {
    const items = this.cartItems();
    this.saveCartToStorage(items);
  });
}
```

### 3. Lazy Loading Routes
All pages are lazy-loaded for optimal performance:
```typescript
{
  path: 'products',
  loadComponent: () => import('./pages/products/product-list.component')
    .then(m => m.ProductListComponent)
}
```

### 4. Error Handling Interceptor
Global HTTP error handling with user-friendly messages:
```typescript
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Handle errors globally
    })
  );
};
```

## 🎨 Styling Approach

- **No CSS Frameworks:** Pure CSS for lightweight bundle
- **Responsive Design:** Mobile-first approach
- **CSS Grid & Flexbox:** Modern layout techniques
- **Component Scoping:** Styles scoped to components
- **Consistent Design System:** Reusable color palette and spacing

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Considerations

- HTTP interceptor for request/response handling
- Environment-based API configuration
- Input validation on forms
- XSS protection through Angular's built-in sanitization

## 🚀 Build & Deployment

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

Build artifacts will be stored in `dist/` directory.

### Environment Configuration
Update `src/environments/environment.prod.ts` for production:
```typescript
export const environment = {
  production: true,
  apiBackendUrl: "https://your-production-api.com/api"
};
```

## 📝 Usage Guide

### Customer Flow

1. **Browse Products**
   - Navigate to Products page
   - Use search to find specific items
   - Filter by categories

2. **Add to Cart**
   - Click "Add to Cart" on product cards
   - Or view product details and add from there
   - Adjust quantities as needed

3. **Review Cart**
   - Click cart icon in navigation
   - Update quantities or remove items
   - View total cost

4. **Checkout**
   - Click "Proceed to Payment"
   - Enter user information
   - Review order summary
   - Confirm order

5. **View Orders**
   - Navigate to "My Orders"
   - See order history and status

## 🧪 Testing

```bash
# Run unit tests
ng test

# Run with coverage
ng test --code-coverage

# Run e2e tests
ng e2e
```

## 📚 Documentation

- [Angular Documentation](https://angular.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [API Documentation](./API_DOCUMENTATION.md)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Development Team** - Initial work

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Search with autocomplete
- [ ] Advanced filtering (price range, ratings)
- [ ] Product recommendations
- [ ] Admin panel for product management
- [ ] Multi-language support

## 🐛 Known Issues

None currently. Please report issues on the GitHub repository.

## 📞 Support

For support, email support@example.com or open an issue on GitHub.

---

**Built with ❤️ using Angular 21 and .NET 10**
