# RxJS Operators vs NGRX Effects Comparison

## 📋 Overview
This document shows the **OLD RxJS approach** (commented) and the **NEW NGRX Effects approach** for handling side effects in the application.

---

## 🔴 OLD APPROACH: Direct RxJS in Component

### Location: `src/app/components/header/header.component.ts`

```typescript
// ❌ OLD WAY - Direct RxJS Subject in Component
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export class HeaderComponent {
  private searchSubject = new Subject<string>();

  constructor() {
    // Business logic mixed with component
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(searchTerm => {
      const queryParams: any = { ...this.router.parseUrl(this.router.url).queryParams };
      if (searchTerm && searchTerm.trim()) {
        queryParams['search'] = searchTerm.trim();
      } else {
        delete queryParams['search'];
      }
      this.router.navigate(['/'], { queryParams });
    });
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.inputValue.set(value);
    this.searchSubject.next(value); // Direct RxJS usage
  }
}
```

### Problems with OLD Approach:
- ❌ Business logic mixed with component
- ❌ Hard to test
- ❌ No centralized state management
- ❌ Difficult to track/search actions
- ❌ Not reusable across components
- ❌ Memory leaks if not unsubscribed properly

---

## ✅ NEW APPROACH: NGRX Effects

### Location: `src/app/store/effects/product.effects.ts`

```typescript
// ✅ NEW WAY - NGRX Effects
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, tap } from 'rxjs/operators';
import * as ProductActions from '../actions/product.actions';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);

  // Effect handles search with debounce
  searchProducts$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ProductActions.searchProducts),
        debounceTime(300),
        distinctUntilChanged((prev, curr) => prev.searchTerm === curr.searchTerm),
        tap(({ searchTerm }) => {
          const currentUrl = this.router.parseUrl(this.router.url);
          const queryParams: any = { ...currentUrl.queryParams };
          
          if (searchTerm && searchTerm.trim()) {
            queryParams['search'] = searchTerm.trim();
          } else {
            delete queryParams['search'];
          }
          
          this.router.navigate(['/'], { queryParams });
        })
      ),
    { dispatch: false } // Side effect only, no new action
  );
}
```

### Benefits of NEW Approach:
- ✅ Centralized side effects
- ✅ Testable in isolation
- ✅ Trackable via Redux DevTools
- ✅ Reusable across components
- ✅ Automatic subscription management
- ✅ Better separation of concerns

---

## 📝 Component Usage Comparison

### OLD: Component with RxJS
```typescript
// Component handles everything
onSearchInput(event: Event): void {
  const value = (event.target as HTMLInputElement).value;
  this.inputValue.set(value);
  this.searchSubject.next(value); // Direct RxJS
}
```

### NEW: Component with NGRX Actions
```typescript
// Component just dispatches actions
onSearchInput(event: Event): void {
  const value = (event.target as HTMLInputElement).value;
  this.inputValue.set(value);
  // Dispatch action - Effect handles the rest
  this.store.dispatch(ProductActions.searchProducts({ searchTerm: value }));
}
```

---

## 🎯 Key Differences

| Aspect | OLD (RxJS) | NEW (NGRX Effects) |
|--------|-----------|-------------------|
| **Location** | Component | Separate Effects file |
| **Testability** | Hard | Easy (isolated) |
| **Tracking** | No | Yes (Redux DevTools) |
| **Reusability** | No | Yes |
| **Memory Management** | Manual unsubscribe | Automatic |
| **Separation** | Mixed | Clean |

---

## 📁 File Structure

```
src/app/
├── components/
│   └── header/
│       └── header.component.ts (dispatches actions)
├── store/
│   ├── actions/
│   │   └── product.actions.ts (defines actions)
│   └── effects/
│       └── product.effects.ts (handles side effects)
```

---

## 🚀 Usage Example

### 1. Define Action
```typescript
// product.actions.ts
export const searchProducts = createAction(
  '[Product] Search Products',
  props<{ searchTerm: string }>()
);
```

### 2. Create Effect
```typescript
// product.effects.ts
searchProducts$ = createEffect(() => 
  this.actions$.pipe(
    ofType(ProductActions.searchProducts),
    debounceTime(300),
    // ... handle side effect
  )
);
```

### 3. Dispatch from Component
```typescript
// header.component.ts
this.store.dispatch(ProductActions.searchProducts({ searchTerm: value }));
```

---

## ✅ Summary

**NGRX Effects** provide a cleaner, more maintainable way to handle side effects compared to direct RxJS usage in components. The commented code shows the old approach for reference, while the new implementation uses NGRX Effects for better architecture.

