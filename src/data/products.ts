export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  currentCount: number;
}

// Products will be loaded from the backend
export const products: Product[] = []; 