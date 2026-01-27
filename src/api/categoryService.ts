import apiClient from "./apiClient";

export const getCategoryBySlug = (categoryurl: string) => {
  return apiClient.get(`/categories/${categoryurl}`);
};