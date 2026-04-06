import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import apiClient from "../api/apiClient"; // adjust path if needed

interface CartContextType {
  cartCount: number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cartCount, setCartCount] = useState<number>(0);

  const refreshCart = async () => {
  try {
    const token = localStorage.getItem("token");

    // 🔹 Guest cart
    if (!token) {
      const guestCart = JSON.parse(
        localStorage.getItem("guest_cart") || "[]"
      );

      const totalQty = Array.isArray(guestCart)
        ? guestCart.reduce(
            (sum: number, item: any) => sum + (item.quantity ?? 1),
            0
          )
        : 0;

      setCartCount(totalQty);
      return;
    }

    // 🔹 Logged-in cart
    const res = await apiClient.get("/cart");

    const items = Array.isArray(res.data?.items)
      ? res.data.items
      : [];

    const totalQty = items.reduce(
      (sum: number, item: any) => sum + (item.quantity ?? 1),
      0
    );

    setCartCount(totalQty);
  } catch (error) {
    console.error("refreshCart failed:", error);
    setCartCount(0);
  }
};

  useEffect(() => {
    refreshCart();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
