export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  isNew?: boolean;
  isSale?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'cash-on-delivery' | 'bank-transfer';
}

export interface Order {
  orderNumber: string;
  items: CartItem[];
  customer: CustomerDetails;
  total: number;
  createdAt: string;
}