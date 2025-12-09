# Angular 20 E-Commerce App

A modern e-commerce application built with Angular 20, featuring all the latest Angular features and best practices.

## Features

- ✅ **Angular 20** - Latest Angular version with standalone components
- ✅ **NGRX** - State management for cart
- ✅ **Signals** - Reactive state with Angular signals
- ✅ **Virtual Scroll** - Optimized rendering for large product lists (1000+ items)
- ✅ **Standalone Components** - Modern component architecture
- ✅ **Control Flow** - New @if, @for syntax
- ✅ **Tailwind CSS** - Modern styling
- ✅ **Unit Tests** - Simple test cases for all components
- ✅ **Optimized Code** - Short, clean, and efficient

## Project Structure

```
src/app/
├── components/
│   ├── product-list/     # Product listing with virtual scroll
│   ├── cart/             # Shopping cart component
│   └── header/           # Navigation header
├── services/
│   └── product.service.ts    # Product service with signals
├── store/
│   ├── actions/          # NGRX actions
│   ├── reducers/         # NGRX reducers
│   └── selectors/        # NGRX selectors
└── models/
    └── product.model.ts  # TypeScript interfaces
```

## Key Technologies

- **Angular 20.1.0** - Framework
- **NGRX 20.0.0** - State management
- **Angular CDK** - Virtual scrolling
- **Tailwind CSS** - Styling
- **RxJS** - Reactive programming

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200`

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

## Features Explained

### 1. Virtual Scroll
The product list uses Angular CDK's virtual scroll to efficiently render 1000+ products without performance issues.

### 2. Signals
Product service uses Angular signals for reactive state management:
- `productsSignal` - Writable signal for products
- `categories` - Computed signal for categories

### 3. NGRX Store
Cart state is managed with NGRX:
- Actions: addToCart, removeFromCart, updateQuantity, clearCart
- Reducer: Handles cart state updates
- Selectors: Memoized selectors for cart items, total, and count

### 4. Standalone Components
All components are standalone, eliminating the need for NgModules.

### 5. Control Flow
Uses new Angular 20 control flow syntax:
- `@if` for conditional rendering
- `@for` for loops

## Code Highlights

### Product Service with Signals
```typescript
productsSignal = signal<Product[]>([]);
products = this.productsSignal.asReadonly();
categories = computed(() => [...new Set(this.productsSignal().map(p => p.category))]);
```

### NGRX Cart Reducer
```typescript
on(CartActions.addToCart, (state, { product }) => {
  const existingItem = state.items.find(item => item.product.id === product.id);
  const items = existingItem
    ? state.items.map(item => item.product.id === product.id 
        ? { ...item, quantity: item.quantity + 1 } 
        : item)
    : [...state.items, { product, quantity: 1 }];
  return { items, total: calculateTotal(items) };
})
```

### Virtual Scroll Implementation
```typescript
<cdk-virtual-scroll-viewport itemSize="300">
  <div *cdkVirtualFor="let product of filteredProducts(); trackBy: trackByFn">
    <!-- Product card -->
  </div>
</cdk-virtual-scroll-viewport>
```

## Testing

Simple unit tests are included for:
- Services
- Components
- Reducers
- Selectors

All tests follow Angular testing best practices with minimal setup.

## Optimization Techniques

1. **Virtual Scrolling** - Only renders visible items
2. **TrackBy Functions** - Optimizes list rendering
3. **Computed Signals** - Memoized derived state
4. **NGRX Selectors** - Memoized state selections
5. **Standalone Components** - Tree-shakeable components
6. **OnPush Change Detection** - (Can be added for further optimization)

## License

MIT

