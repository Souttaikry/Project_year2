import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerLogin } from '../../models/customer-login.model';
import { Product } from '../../models/product.model';
import { CustomerActivityService } from '../../services/customer-activity.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  customerLogins: CustomerLogin[] = [];
  savedProductId: number | null = null;
  errorMessage = '';
  username = localStorage.getItem('username') ?? '';
  searchTerm = '';

  constructor(
    private productService: ProductService,
    private customerActivityService: CustomerActivityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (localStorage.getItem('loggedIn') !== 'true' || localStorage.getItem('role') !== 'admin') {
      this.router.navigate(['/login']);
      return;
    }

    this.productService.getProducts().subscribe(products => {
      this.products = products.map(product => ({ ...product }));
    });
    this.customerLogins = this.customerActivityService.getCustomerLogins();
  }

  get filteredProducts(): Product[] {
    const search = this.searchTerm.trim().toLocaleLowerCase();
    if (!search) {
      return this.products;
    }
    return this.products.filter(product =>
      `${product.name} ${product.category}`.toLocaleLowerCase().includes(search)
    );
  }

  get totalStock(): number {
    return this.products.reduce((total, product) => total + product.stock, 0);
  }

  get lowStockCount(): number {
    return this.products.filter(product => product.stock <= 5).length;
  }

  get customerLoginCount(): number {
    return this.customerLogins.reduce((total, record) => total + record.loginCount, 0);
  }

  saveProduct(product: Product): void {
    if (!Number.isFinite(product.price) || product.price < 0) {
      this.errorMessage = 'Enter a valid non-negative price.';
      return;
    }
    if (!Number.isInteger(product.stock) || product.stock < 0) {
      this.errorMessage = 'Enter stock as a non-negative whole number.';
      return;
    }

    this.productService.updateProductInventory(product.id, product.price, product.stock);
    this.savedProductId = product.id;
    this.errorMessage = '';
  }
}
