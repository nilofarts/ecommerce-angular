import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { AppState } from '../store/app.state';
import { selectCartItems } from '../store/selectors/cart.selectors';

export const cartGuard: CanActivateFn = (route, state) => {
  const store = inject(Store<AppState>);
  const router = inject(Router);

  return store.select(selectCartItems).pipe(
    take(1),
    map(items => {
      if (items.length === 0) {
        router.navigate(['/']);
        return false;
      }
      return true;
    })
  );
};

