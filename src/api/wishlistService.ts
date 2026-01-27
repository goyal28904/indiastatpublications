import apiClient from "./apiClient";

export const getWishlistApi = () => apiClient.get("/wishlist");
export const addWishlistApi = (bookId: number) =>
  apiClient.post("/wishlist", { BookId: bookId });
export const removeWishlistApi = (id: number) =>
  apiClient.delete(`/wishlist/${id}`);
export const wishlistExistsApi = (bookId: number) =>
  apiClient.get(`/wishlist/exists/${bookId}`);