export type ProductCategory = 'makanan-utama' | 'lauk-pauk' | 'minuman' | 'paket-hemat';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  rating: number;
  reviewCount: number;
  isPopular?: boolean;
  isSpicy?: boolean;
  spicyLevel?: number; // 0 - 3
  portion?: string;
  prepTime?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export type OrderType = 'delivery' | 'pickup';
export type PaymentMethod = 'cod' | 'transfer';

export interface CheckoutFormData {
  customerName: string;
  whatsappNumber: string;
  deliveryAddress: string;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  orderNotes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  favoriteDish: string;
}
