import axios from "axios";
import { Restaurant, Review } from "../types/types";

const BASE = process.env.API_BASE || "http://localhost:4000";
const api = axios.create({ baseURL: BASE });

export const fetchRestaurants = async (q?: string): Promise<Restaurant[]> => {
  const params: any = {};
  if (q) params.q = q;
  const { data } = await api.get<Restaurant[]>("/restaurants", { params });
  return data;
};

export const fetchRestaurant = async (id: string): Promise<Restaurant> => {
  const { data } = await api.get<Restaurant>(`/restaurants/${id}`);
  return data;
};

export const fetchReviews = async (restaurantId: string): Promise<Review[]> => {
  const { data } = await api.get<Review[]>("/reviews", {
    params: { restaurantId },
  });
  return data;
};

export const postReview = async (payload: Omit<Review, "id" | "createdAt">) => {
  const body = { ...payload, createdAt: new Date().toISOString() };
  const { data } = await api.post<Review>("/reviews", body);
  return data;
};

export default api;
