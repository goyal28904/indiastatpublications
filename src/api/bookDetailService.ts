import apiClient from "./apiClient";

/* =======================
   DTO TYPES
======================= */

export interface BookImageDto {
  imageUrl: string;
  isCover: boolean;
  displayOrder: number;
}

export interface BookPriceDto {
  bookType: "Print" | "Flip" | "Web";
  price: number;
  salePrice?: number;
  currency: "INR" | "USD";
}

export interface BookDetailDto {
  id: number;
  sku: string;
  title: string;
  description?: string;
  author?: string;
  isbn?: string;
  language?: string;
  pageCount?: number;
  rating?: number;
  totalReview?: number;
  slug: string;
  images: BookImageDto[];
  prices: BookPriceDto[];
  categories: string[];
  tags: string[];
}

export interface BookListDto {
  id: number;
  title: string;
  slug: string;
  author?: string;
  rating?: number;
  price?: number;
  salePrice?: number;
  coverImage?: string;
}

/* =======================
   API CALLS
======================= */

export const getBookDetail = (slug: string) =>
  apiClient.get<BookDetailDto>(`/books/${slug}`);

export const getSimilarBooks = (slug: string) =>
  apiClient.get<BookListDto[]>(`/books/${slug}/similar`);
