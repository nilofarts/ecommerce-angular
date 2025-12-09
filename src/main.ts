import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { AppComponent } from './app/app.component';
import { cartReducer } from './app/store/reducers/cart.reducer';
import { ProductEffects } from './app/store/effects/product.effects';
import { apiInterceptor } from './app/interceptors/api.interceptor';
import { cartGuard } from './app/guards/cart.guard';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptors([apiInterceptor])),
    provideRouter([
      { 
        path: '', 
        loadComponent: () => import('./app/components/product-list/product-list.component').then(m => m.ProductListComponent)
      },
      { 
        path: 'cart', 
        loadComponent: () => import('./app/components/cart/cart.component').then(m => m.CartComponent)
      },
      { 
        path: 'checkout', 
        loadComponent: () => import('./app/components/checkout/checkout.component').then(m => m.CheckoutComponent),
        canActivate: [cartGuard]
      }
    ]),
    provideStore({ cart: cartReducer }),
    provideEffects([ProductEffects]),
    provideStoreDevtools({ maxAge: 25 })
  ]
});
