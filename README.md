# Angular Product Cart Project

A basic Angular application with a product store featuring a shopping cart functionality.

## Features

- **Header Component**: Displays the store name and cart information (item count and total price)
- **Home Component**: Shows a grid of products with add-to-cart functionality
- **Cart Service**: Manages cart state using Angular signals
- **Product Management**: Displays products with images, descriptions, prices, and categories

## Project Structure

```
src/app/
├── components/
│   ├── header/
│   │   └── header.component.ts
│   └── home/
│       └── home.component.ts
├── models/
│   └── product.model.ts
├── services/
│   └── cart.service.ts
├── app.ts
├── app.html
└── app.scss
```

## Components

### Header Component
- Displays "Product Store" title
- Shows cart item count and total price
- Cart button (currently logs to console)

### Home Component
- Displays 6 sample products in a responsive grid
- Each product shows image, name, description, category, and price
- "Add to Cart" button for each product
- Loading state when adding items

### Cart Service
- Uses Angular signals for reactive state management
- Methods: `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`
- Computed properties: `getCartCount()`, `getCartTotal()`

