# 🚀 Quick Start Guide - eCommerce Angular

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Angular CLI 21+ (`npm install -g @angular/cli`)
- .NET 10 API running on `https://localhost:7282`

---

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API URL

Check `src/environments/environment.ts`:

```typescript
export const environment = {
    apiBackendUrl: "https://localhost:7282/api"
};
```

Update if your API runs on a different URL.

### 3. Start Development Server

```bash
npm start
```

Or:

```bash
ng serve
```

### 4. Open Browser

Navigate to: **http://localhost:4200/**

---

## 📱 Features Overview

### 🏠 Home/Products (`/products`)
- Browse all products
- Search by name, code, or description
- Filter by category
- Add to cart from grid view

### 🔍 Product Detail (`/products/:id`)
- View full product information
- Select quantity
- Add to cart
- Image zoom/fallback

### 🛒 Shopping Cart (`/cart`)
- View cart items
- Update quantities
- Remove items
- See total price
- Proceed to checkout

### 💳 Checkout (`/checkout`)
- Review order summary
- Enter user information
- Add order notes
- Place order

### 📦 Orders (`/orders`)
- View order history
- See order status
- Order details

### ✅ Order Success (`/orders/success`)
- Confirmation message
- Quick actions

---

## 🗂️ Project Structure

```
src/app/
├── pages/              # Feature modules
│   ├── products/       # Product list & detail
│   ├── cart/           # Shopping cart
│   ├── checkout/       # Checkout flow
│   └── orders/         # Order history
├── shared/
│   ├── services/       # API services
│   ├── models/         # TypeScript interfaces
│   ├── interceptors/   # HTTP interceptors
│   └── layout/         # App layout
├── app.config.ts       # App configuration
└── app.routes.ts       # Route definitions
```

---

## 🔧 Development Commands

### Start Dev Server
```bash
npm start
```

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

### Lint Code
```bash
ng lint
```

---

## 📡 API Endpoints Used

| Module | Endpoint | Method |
|--------|----------|--------|
| Products | `/api/products` | GET, POST |
| | `/api/products/{id}` | GET, PUT, DELETE |
| Categories | `/api/categories` | GET, POST |
| | `/api/categories/{id}` | GET, PUT, DELETE |
| Orders | `/api/orders` | GET, POST |
| | `/api/orders/{id}` | GET, PUT, DELETE |
| | `/api/orders/{id}/state` | PUT |
| Users | `/api/users` | POST |
| | `/api/users/{id}` | GET |
| | `/api/users/by-email/{email}` | GET |

---

## 🎨 Customization

### Change API URL
Edit `src/environments/environment.ts`

### Modify Styles
Each component has its own styles:
- Inline in component file
- Or separate `.css` file

### Add New Features
1. Create component: `ng g c pages/feature-name`
2. Add route in `app.routes.ts`
3. Create service if needed: `ng g s shared/services/feature`

---

## 🛠️ Troubleshooting

### Port Already in Use
```bash
ng serve --port 4201
```

### API Connection Issues
- Check API is running on correct port
- Verify CORS is enabled on API
- Check `environment.ts` URL

### TypeScript Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clean build
ng build --configuration production
```

---

## 📚 Key Technologies

- **Angular 21** - Framework
- **TypeScript** - Language
- **Signals** - State management
- **RxJS** - Reactive programming
- **HttpClient** - HTTP requests
- **Router** - Navigation

---

## 🎯 User Flow

```
1. User lands on Product List
   ↓
2. Browses products / Uses search & filters
   ↓
3. Clicks product → View details
   ↓
4. Adds to cart (quantity selection)
   ↓
5. Cart updates (badge shows count)
   ↓
6. Goes to Cart → Reviews items
   ↓
7. Proceeds to Checkout
   ↓
8. Fills user info → Confirms order
   ↓
9. Order created → Success page
   ↓
10. View order in Order History
```

---

## 💡 Tips

### Cart Persistence
- Cart is saved in localStorage
- Persists across browser sessions
- Clear with `localStorage.clear()`

### State Management
- Cart uses Angular Signals
- Reactive and efficient
- Computed values auto-update

### Lazy Loading
- All routes are lazy loaded
- Improves initial load time
- Smaller bundle size

---

## 🐛 Common Issues

### Issue: "Cannot find module"
**Solution:** Run `npm install`

### Issue: Cart not persisting
**Solution:** Check browser localStorage is enabled

### Issue: API 404 errors
**Solution:** Verify API base URL in environment file

### Issue: CORS errors
**Solution:** Enable CORS in .NET API configuration

---

## 📞 Support

For issues or questions:
1. Check [ECOMMERCE_README.md](./ECOMMERCE_README.md)
2. Check [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
3. Review API documentation

---

## ✅ Checklist

Before starting development:

- [ ] Node.js installed
- [ ] Angular CLI installed
- [ ] Dependencies installed (`npm install`)
- [ ] API is running
- [ ] Environment URL is correct
- [ ] Browser opened to localhost:4200

---

**Happy Coding! 🎉**
