import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
// OLD RXJS APPROACH (Commented - Previously used directly in component)
// import { Subject } from 'rxjs';
// import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import { selectCartItemCount } from '../../store/selectors/cart.selectors';
import { ProductService } from '../../services/product.service';
import * as ProductActions from '../../store/actions/product.actions';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  private store = inject(Store<AppState>);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  
  // OLD RXJS APPROACH (Commented - Previously used Subject with debounce)
  // private searchSubject = new Subject<string>();
  // constructor() {
  //   this.searchSubject.pipe(
  //     debounceTime(300),
  //     distinctUntilChanged()
  //   ).subscribe(searchTerm => {
  //     const queryParams: any = { ...this.router.parseUrl(this.router.url).queryParams };
  //     if (searchTerm && searchTerm.trim()) {
  //       queryParams['search'] = searchTerm.trim();
  //     } else {
  //       delete queryParams['search'];
  //     }
  //     this.router.navigate(['/'], { queryParams });
  //   });
  // }

  cartCount$ = this.store.select(selectCartItemCount);
  categories = this.productService.categories;
  inputValue = signal<string>('');

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.inputValue.set(params['search']);
      } else {
        this.inputValue.set('');
      }
    });
  }

  // NEW APPROACH: Using NGRX Effects instead of direct RxJS
  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.inputValue.set(value);
    // Dispatch action - Effect will handle debounce and navigation
    this.store.dispatch(ProductActions.searchProducts({ searchTerm: value }));
  }

  // OLD APPROACH (Commented - Previously used direct navigation)
  // onSearchInput(event: Event): void {
  //   const value = (event.target as HTMLInputElement).value;
  //   this.inputValue.set(value);
  //   this.searchSubject.next(value); // Old: Direct RxJS Subject
  // }

  onSearch(): void {
    // Dispatch action - Effect will handle navigation
    this.store.dispatch(ProductActions.searchProducts({ searchTerm: this.inputValue() }));
  }

  // NEW APPROACH: Using NGRX Actions
  filterByCategory(category: string): void {
    // Dispatch action - Effect will handle navigation
    this.store.dispatch(ProductActions.filterByCategory({ category }));
  }

  // OLD APPROACH (Commented - Previously used direct navigation)
  // filterByCategory(category: string): void {
  //   this.router.navigate(['/'], { queryParams: { category } });
  // }
}

