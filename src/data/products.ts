export interface Product {
  id: string;
  name: string;
  desiredCount: number;
  currentCount: number;
  price: number;
  hidden: boolean;
}

// Products will be loaded from the backend
export const products: Product[] = []; 