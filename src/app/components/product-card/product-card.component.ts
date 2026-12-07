// import { Component, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { Product } from '../../models/product.model';
// import { ProductService } from '../../services/product.service';

// @Component({
//   selector: 'app-product-card',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './product-card.component.html',
//   styleUrls: ['./product-card.component.css']
// })
// export class ProductCardComponent {
//   @Input() product!: Product;

//   constructor(
//     private productService: ProductService,
//     private router: Router
//   ) {}

//   addToCart() {
//     const loggedIn = localStorage.getItem('loggedIn');

//     if (loggedIn !== 'true') {
//       alert('Please login before buying a product.');
//       this.router.navigate(['/login']);
//       return;
//     }

//     this.productService.addToCart(this.product);
//   }
// }

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {

  @Input() product!: Product;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  addToCart() {

    const loggedIn = localStorage.getItem('loggedIn');

    if (loggedIn !== 'true') {
      alert('Please login before buying a product.');
      this.router.navigate(['/login']);
      return;
    }

    try {
      this.productService.addToCart(this.product);
      this.added = true;
      this.errorMessage = '';
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : 'Unable to add this product to the cart.';
    }
  }

  added = false;
  errorMessage = '';
}