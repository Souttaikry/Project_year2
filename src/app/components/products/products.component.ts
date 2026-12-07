import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  featuredProducts: Product[] = [];
  allProducts: Product[] = [];
  selectedCategory = 'All';
  categories = ['All','ម៉ាសបិទមុខ', 'UV', 'សាប៊ូកក់ពណ៍សក់', 'ប្រែងលាបដៃ', 'ម៉ាសអប់មុខ', 'ឈុតថែរក្សាសក់', 'ឈុតសម្រាប់លក់ខូច'];
  products: any = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getFeaturedProducts().subscribe(products => {
      this.featuredProducts = products;
    });

    this.productService.getProducts().subscribe(products => {
      this.allProducts = products;
      this.products = products;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  getFilteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.allProducts;
    }
    return this.allProducts.filter(product => product.category === this.selectedCategory);
  }
}