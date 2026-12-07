import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartCount$ = this.productService.cart$.pipe(
    map(items => items.reduce((count, item) => count + item.quantity, 0))
  );

  constructor(private productService: ProductService) {}

  addToCart(product: Product): void {
    this.productService.addToCart(product);
  }

  getCartItems() {
    return this.productService.getCartItems();
  }
}