import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { selectCartItems, selectCartTotal } from '../../store/selectors/cart.selectors';
import * as CartActions from '../../store/actions/cart.actions';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  private store = inject(Store<AppState>);
  private router = inject(Router);

  cartItems$ = this.store.select(selectCartItems);
  cartTotal$ = this.store.select(selectCartTotal);

  // Template-driven form model
  checkoutForm = {
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  isSubmitted = false;

  onSubmit(): void {
    this.isSubmitted = true;
    if (this.isFormValid()) {
      // Process checkout
      alert('Order placed successfully!');
      this.store.dispatch(CartActions.clearCart());
      this.router.navigate(['/']);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.checkoutForm.name &&
      this.checkoutForm.email &&
      this.checkoutForm.address &&
      this.checkoutForm.city &&
      this.checkoutForm.zipCode &&
      this.checkoutForm.cardNumber &&
      this.checkoutForm.expiryDate &&
      this.checkoutForm.cvv
    );
  }
}

