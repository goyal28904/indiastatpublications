export interface GuestCartItem {
  book_id: number;
  title: string;
  coverImage: string;
  price: number;
  quantity: number;
}

const KEY = "guest_cart";

/* ======================
   GET CART
   ====================== */
export const getGuestCart = (): GuestCartItem[] =>
  JSON.parse(localStorage.getItem(KEY) || "[]");

/* ======================
   ADD TO CART
   ====================== */
export const addGuestCart = (item: Omit<GuestCartItem, "quantity">) => {
  const cart = getGuestCart();
  const existing = cart.find(c => c.book_id === item.book_id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  localStorage.setItem(KEY, JSON.stringify(cart));
};

/* ======================
   UPDATE QUANTITY
   ====================== */
export const updateGuestQty = (book_id: number, qty: number) => {
  const cart = getGuestCart().map(item =>
    item.book_id === book_id ? { ...item, quantity: qty } : item
  );

  localStorage.setItem(KEY, JSON.stringify(cart));
};

/* ======================
   REMOVE ITEM
   ====================== */
export const removeGuestItem = (book_id: number) => {
  const cart = getGuestCart().filter(i => i.book_id !== book_id);
  localStorage.setItem(KEY, JSON.stringify(cart));
};
