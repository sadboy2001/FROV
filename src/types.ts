export interface Product {
  id: string;
  name: string;
  emoji: string;
  category: 'fruits' | 'vegetables' | 'berries' | 'greens';
  price: number; // цена за кг
  unit: string;
  minQty: number;
  step: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  comment: string;
}
