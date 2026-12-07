import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { CartItem, CustomerDetails, Order, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly productStorageKey = 'cosmeBeautyProducts';
  private products: Product[] = this.loadProducts([
    {
      id: 1,
      name: 'ម៉ាសបិទមុខជប៉ុន',
      price: 50,
      stock: 20,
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
      stock: 20,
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
      stock: 20,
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
      stock: 20,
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
      stock: 20,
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
      stock: 20,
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
      stock: 20,
      image: 'assets/products/brokenhair.jpg',
      category: 'ឈុតសម្រាប់លក់ខូច',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    },
    {
      id: 8,
      name: 'ផលិតផលជប៉ុន',
      price: 52,
      stock: 20,
      image: 'assets/products/japenproduct.jpg',
      category: 'ផលិតផលជប៉ុនល្អ!',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    },
    {
      id: 9,
      name: 'បន្ទះបិទភ្នែក',
      price: 24,
      stock: 20,
      image: 'assets/products/jalimark.jpg',
      category: 'បន្ទះបិទភ្នែកខ្មែរ',
      rating: 4.9,
      reviews: 267,
      description: 'Intensive hydrating serum with hyaluronic acid and vitamins.',
      isNew: true
    }
  ]);
  private productsSubject = new BehaviorSubject<Product[]>(this.products);

  private readonly cartStorageKey = 'cosmeBeautyCart';
  private readonly orderStorageKey = 'cosmeBeautyLatestOrder';
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  public cart$ = this.cartSubject.asObservable();

  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.productsSubject.pipe(
      map(products => products.filter(product => product.isNew || product.isSale).slice(0, 4))
    );
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addToCart(product: Product): void {
    const inventoryProduct = this.products.find(item => item.id === product.id);
    if (!inventoryProduct) {
      throw new Error(`Product ${product.id} was not found.`);
    }

    const currentCart = [...this.cartSubject.value];
    const existingItem = currentCart.find(item => item.id === product.id);

    if ((existingItem?.quantity ?? 0) >= inventoryProduct.stock) {
      throw new Error(`No more stock is available for ${inventoryProduct.name}.`);
    }

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({ ...inventoryProduct, quantity: 1 });
    }

    this.updateCart(currentCart);
  }

  removeFromCart(productId: number): void {
    this.updateCart(this.cartSubject.value.filter(item => item.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = [...this.cartSubject.value];
    const item = currentCart.find(item => item.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        const inventoryProduct = this.products.find(product => product.id === productId);
        if (!inventoryProduct || quantity > inventoryProduct.stock) {
          throw new Error(`Requested quantity exceeds available stock for ${item.name}.`);
        }
        item.quantity = quantity;
        this.updateCart(currentCart);
      }
    }
  }

  updateProductInventory(productId: number, price: number, stock: number): void {
    if (!Number.isFinite(price) || price < 0) {
      throw new Error('Price must be a non-negative number.');
    }
    if (!Number.isInteger(stock) || stock < 0) {
      throw new Error('Stock must be a non-negative whole number.');
    }

    const productExists = this.products.some(product => product.id === productId);
    if (!productExists) {
      throw new Error(`Product ${productId} was not found.`);
    }

    this.products = this.products.map(product =>
      product.id === productId ? { ...product, price, stock } : product
    );
    localStorage.setItem(this.productStorageKey, JSON.stringify(this.products));
    this.productsSubject.next(this.products);

    const updatedCart = this.cartSubject.value.map(item =>
      item.id === productId ? { ...item, price, stock } : item
    );
    this.updateCart(updatedCart);
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartItemCount(): number {
    return this.cartSubject.value.reduce((count, item) => count + item.quantity, 0);
  }

  getCartItems(): CartItem[] {
    return this.cartSubject.value.map(item => ({ ...item }));
  }

  createOrder(customer: CustomerDetails): Order {
    if (this.cartSubject.value.length === 0) {
      throw new Error('Cannot create an order with an empty cart.');
    }

    const items = this.cartSubject.value.map(item => {
      const product = this.products.find(current => current.id === item.id);
      if (!product || item.quantity > product.stock) {
        throw new Error(`Insufficient stock for ${item.name}.`);
      }
      return { ...product, quantity: item.quantity };
    });

    const order: Order = {
      orderNumber: `CB-${Date.now()}`,
      items,
      customer: { ...customer },
      total: items.reduce((total, item) => total + item.price * item.quantity, 0),
      createdAt: new Date().toISOString()
    };

    this.products = this.products.map(product => {
      const orderedItem = items.find(item => item.id === product.id);
      return orderedItem
        ? { ...product, stock: product.stock - orderedItem.quantity }
        : product;
    });
    localStorage.setItem(this.productStorageKey, JSON.stringify(this.products));
    this.productsSubject.next(this.products);
    localStorage.setItem(this.orderStorageKey, JSON.stringify(order));
    this.updateCart([]);
    return order;
  }

  getLatestOrder(): Order | null {
    const storedOrder = localStorage.getItem(this.orderStorageKey);
    return storedOrder ? JSON.parse(storedOrder) as Order : null;
  }

  private loadCart(): CartItem[] {
    const storedCart = localStorage.getItem(this.cartStorageKey);
    if (!storedCart) {
      return [];
    }
    return (JSON.parse(storedCart) as CartItem[]).map(item => {
      const product = this.products.find(current => current.id === item.id);
      return product ? { ...item, stock: product.stock } : item;
    });
  }

  private loadProducts(defaultProducts: Product[]): Product[] {
    const storedProducts = localStorage.getItem(this.productStorageKey);
    return storedProducts ? JSON.parse(storedProducts) as Product[] : defaultProducts;
  }

  private updateCart(items: CartItem[]): void {
    localStorage.setItem(this.cartStorageKey, JSON.stringify(items));
    this.cartSubject.next(items);
  }
}
