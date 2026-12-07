import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CustomerDetails } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  errorMessage = '';
  customer: CustomerDetails = {
    name: localStorage.getItem('username') ?? '',
    phone: '',
    address: '',
    paymentMethod: 'cash-on-delivery'
  };

  constructor(public productService: ProductService, private router: Router) {
    if (productService.getCartItemCount() === 0) {
      this.router.navigate(['/cart']);
    }
  }

  placeOrder(): void {
    if (localStorage.getItem('loggedIn') !== 'true') {
      this.router.navigate(['/login']);
      return;
    }

    try {
      this.productService.createOrder(this.customer);
      this.router.navigate(['/invoice']);
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : 'Unable to place this order.';
    }
  }
}
