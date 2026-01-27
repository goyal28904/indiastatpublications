import apiClient from "./apiClient";

export interface Book {
  id: number;
  title: string;
  slug: string;
  author: string;
  price: number;
  salePrice: number;
  coverImage: string;
  rating: number;
}

export interface PagedBooksResponse {
  items: Book[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export const getBooks = async (params?: {
  categorySlug?: string;
  formatSlug?: string;
  stateSlug?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}) => {
  const response = await apiClient.get<Book[]>("/books", { params });
  return response.data;
};