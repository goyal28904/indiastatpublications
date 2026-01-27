import apiClient from "./apiClient";

export interface OrderItem {
  id: number;
  book_id: number;
  quantity: number;
  price: number;
  bookName: string;
  author: string;
  format: string;
  imageUrl: string;
}

export interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: string;
  items: OrderItem[];
}

export const getOrdersByUser = (userId: number) => {
  return apiClient.get<Order[]>(`/orders/user/${userId}`);
};

export const getOrderById = (orderId: number) => {
  return apiClient.get<Order>(`/orders/${orderId}`);
};