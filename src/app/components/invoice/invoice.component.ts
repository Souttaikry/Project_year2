import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Order } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})
export class InvoiceComponent implements OnInit {
  order: Order | null = null;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.order = this.productService.getLatestOrder();
    if (!this.order) {
      this.router.navigate(['/cart']);
    }
  }

  printInvoice(): void {
    window.print();
  }
}
