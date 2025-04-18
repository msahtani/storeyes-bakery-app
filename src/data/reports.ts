export interface Report {
  id: string;
  date: Date;
  inventory: {
    productId: string;
    currentCount: number;
    desiredCount: number;
  }[];
} 