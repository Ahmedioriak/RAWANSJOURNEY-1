
export enum OrderStatus {
  PENDING = 'قيد التجهيز',
  DELIVERING = 'جاري التوصيل',
  DELIVERED = 'تم التوصيل',
  CANCELLED = 'ملغي'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  inStock: boolean;
  category: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface SiteTheme {
  primary: string; // اللون الأساسي (الذهبي عادة)
  secondary: string; // اللون الفرعي (الشوكولاتة الداكنة عادة)
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  orderCode: number; // Sequential starting from 12000
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  timestamp: number;
  paymentProofUrl?: string; // Image of payment proof
}
