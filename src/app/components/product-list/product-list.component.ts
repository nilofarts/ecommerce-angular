import { Component, signal, computed, inject, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/app.state';
import * as CartActions from '../../store/actions/cart.actions';
import { Subject, fromEvent } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { RatingComponent } from '../rating/rating.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ScrollingModule, RatingComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent implements OnInit, OnDestroy {
  // injected services (must be declared before any field that uses them)
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private store = inject(Store<AppState>);

  // signals / state
  selectedCategory = signal<string>('');
  inputValue = signal<string>('');
  search = signal<string>('');
  categories = this.productService.categories;
  Math = Math;

  // Compatibility: provide a filteredProducts() computed for tests / other code
  filteredProducts = computed(() => {
    const category = this.selectedCategory();
    const q = this.search().toLowerCase().trim();
    let products: Product[] = category
      ? this.productService.getProductsByCategory(category)
      : this.productService.products();

    if (q) {
      products = products.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (((p as any).brand || '') as string).toLowerCase().includes(q)
      );
    }
    return products;
  });

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();
  private readonly DEBOUNCE_MS = 300;

  // responsive columns (1..4), updated on resize
  columns = signal<number>(this.calcColumns(window.innerWidth));
  private resize$ = fromEvent(window, 'resize');

  // chunk products into rows of `columns()`
  rows = computed(() => {
    const cols = Math.max(1, this.columns());
    const q = this.search().toLowerCase().trim();
    const category = this.selectedCategory();
    let products: Product[] = category
      ? this.productService.getProductsByCategory(category)
      : this.productService.products();

    if (q) {
      products = products.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (((p as any).brand || '') as string).toLowerCase().includes(q)
      );
    }

    const out: Product[][] = [];
    for (let i = 0; i < products.length; i += cols) {
      out.push(products.slice(i, i + cols));
    }
    return out;
  });

  readonly ROW_HEIGHT = 420;

  ngOnInit(): void {
    // sync query params
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: Params) => {
        if (params['category']) this.selectedCategory.set(params['category']);
        if (params['q']) {
          this.inputValue.set(params['q']);
          this.search.set(params['q']);
        }
      });

    // RxJS debounce for input
    this.searchSubject.pipe(
      debounceTime(this.DEBOUNCE_MS),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      this.search.set(value);
      this.updateQueryParams();
    });

    // listen to window resize to update columns
    this.resize$.pipe(debounceTime(150), takeUntil(this.destroy$)).subscribe(() => {
      this.columns.set(this.calcColumns(window.innerWidth));
    });
  }

  private calcColumns(width: number): number {
    if (width >= 1200) return 4;
    if (width >= 992) return 3;
    if (width >= 640) return 2;
    return 1;
  }

  onSearchInput(value: string) {
    this.inputValue.set(value);
    this.searchSubject.next(value);
  }

  clearSearch() {
    this.inputValue.set('');
    this.search.set('');
    this.updateQueryParams();
  }

  updateQueryParams() {
    const q = this.search();
    const category = this.selectedCategory();
    const queryParams: any = {};
    if (category) queryParams.category = category;
    if (q) queryParams.q = q;
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }

  addToCart(product: Product): void {
    this.store.dispatch(CartActions.addToCart({ product }));
  }

  trackByRow(index: number, row: Product[]): string {
    const first = row[0];
    return `${first ? first.id : 'r'}-${index}`;
  }

  trackByProduct(_: number, product: Product): number {
    return product.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}