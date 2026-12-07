import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, CartItem } from '../models/product.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'ម៉ាសបិទមុខជប៉ុន',
      price: 50,
      originalPrice: 60,
      image: 'assets/products/mark.jpg',
      category: 'ម៉ាសបិទមុខ',
      rating: 4.8,
      reviews: 124,
      description: 'Long-lasting foundation with natural coverage and SPF protection.',
      isNew: true,
      isSale: true
    },
    {
      id: 2,
      name: 'ស្រ្តៃយ៍បាញ់ការពារកម្តៅថ្ងៃ',
      price: 20,
      image: 'assets/products/uv.jpg',
      category: 'UV',
      rating: 4.6,
      reviews: 89,
      description: 'Beautiful warm-toned blush palette perfect for any skin tone.',
      isNew: false
    },
    {
      id: 3,
      name: 'សាប៊ូកក់ពណ៍សក់',
      price: 15,
      image: 'assets/products/shampoo.jpg',
      category: 'សាប៊ូកក់ពណ៍សក់',
      rating: 4.9,
      reviews: 156,
      description: 'Luxurious matte lipstick with intense color payoff and comfort.',
      isNew: true
    },
    {
      id: 4,
      name: 'ប្រែងលាបដៃ',
      price: 25,
      originalPrice: 48,
      image: 'assets/products/old.jpg',
      category: 'ប្រែងលាបដៃ',
      rating: 4.7,
      reviews: 203,
      description: 'Illuminating highlighter for that perfect golden glow.',
      isSale: true
    },
    {
      id: 5,
      name: 'ម៉ាសអប់មុខ',
      price: 46,
      image: 'assets/products/nightcream.jpg',
      category: 'ម៉ាសអប់មុខ',
      rating: 4.8,
      reviews: 178,
      description: 'Professional eyeshadow palette with 12 stunning shades.',
      isNew: false
    },
    {
      id: 6,
      name: 'ឈុតថែរក្សាសក់',
      price: 32,
      image: 'assets/products/carehair.jpg',
      category: 'ឈុតថែរក្សាសក់',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    },
    {
      id: 7,
      name: 'ឈុតសម្រាប់លក់ខូច',
      price: 16,
      image: 'assets/products/brokenhair.jpg',
      category: 'ឈុតសម្រាប់លក់ខូច',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    },
    {
      id: 7,
      name: 'ផលិតផលជប៉ុន',
      price: 52,
      image: 'assets/products/japenproduct.jpg',
      category: 'ផលិតផលជប៉ុនល្អ!',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    },
    {
      id: 7,
      name: 'បន្ទះបិទភ្នែក',
      price: 24,
      image: 'assets/products/jalimark.jpg',
      category: 'បន្ទះបិទភ្នែកខ្មែរ',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    }
  ];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return new BehaviorSubject(this.products).asObservable();
  }

  getFeaturedProducts(): Observable<Product[]> {
    const featured = this.products.filter(p => p.isNew || p.isSale).slice(0, 4);
    return new BehaviorSubject(featured).asObservable();
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addToCart(product: Product): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    this.cartSubject.next([...currentCart]);
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartSubject.value;
    const updatedCart = currentCart.filter(item => item.id !== productId);
    this.cartSubject.next(updatedCart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.find(item => item.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.cartSubject.next([...currentCart]);
      }
    }
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartItemCount(): number {
    return this.cartSubject.value.reduce((count, item) => count + item.quantity, 0);
  }

  constructor(private http: HttpClient) {}
}
