export type Review = {
  id: string;
  restaurantId: string;
  author: string;
  rating: number; // 1-5
  text?: string;
  createdAt: string;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  averageRating: number;
  description?: string;
};
