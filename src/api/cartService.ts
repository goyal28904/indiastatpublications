import apiClient from "./apiClient";
import { getGuestCart } from "./guestCartService"; // make sure path is correct

/* ======================
   LOGGED-IN USER
   ====================== */
export const addToCartApi = (book_id: number) =>
  apiClient.post("/cart/add", { book_id, quantity: 1 });

export const getCartApi = () => apiClient.get("/cart");

export const updateCartApi = (id: number, quantity: number) =>
  apiClient.put(`/cart/${id}`, { quantity });

export const removeCartApi = (id: number) => apiClient.delete(`/cart/${id}`);

/* ======================
   MERGE GUEST CART
   ====================== */
export const mergeGuestCartApi = async () => {
  const guestCart = getGuestCart();

  if (guestCart.length > 0) {
    await apiClient.post(
      "/cart/merge",
      guestCart.map(i => ({
        book_id: i.book_id,
        quantity: i.quantity,
      }))
    );

    localStorage.removeItem("guest_cart");
  }
};