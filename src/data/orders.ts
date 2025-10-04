export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: number;
  manager: string;
  orderTime: string; // ISO datetime format
  createdAt: string | null;
  items: OrderItem[];
  totalAmount: number;
  valid: boolean;
}