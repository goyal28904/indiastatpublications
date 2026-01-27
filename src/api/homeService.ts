import apiClient from "./apiClient";
import type { Book } from "./bookService";
import type { FaqDto } from "./faqService";

export const HomeService = {
  getPopularAuthors: async (limit = 8): Promise<Book[]> => {
    const res = await apiClient.get<Book[]>("/books/popular-authors", {
      params: { limit },
    });
    return res.data;
  },

  getRecommendedBooks: async (page = 1, pageSize = 6): Promise<Book[]> => {
    const res = await apiClient.get<Book[]>("/books/recommended", {
      params: { page, pageSize },
    });
    return res.data;
  },

  getFreeBooks: async (page = 1, pageSize = 6): Promise<Book[]> => {
    const res = await apiClient.get<Book[]>("/books/free", {
      params: { page, pageSize },
    });
    return res.data;
  },

  getFaqs: async (): Promise<FaqDto[]> => {
    const res = await apiClient.get<FaqDto[]>("/faqs");
    return res.data;
  },
};