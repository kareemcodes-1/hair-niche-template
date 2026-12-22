import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartProduct = {
  _id: string;
  name: string;
  price: number;
  imageUrl?: string;
  img?: string;
  images?: string[];
};

export type CartItem = { item: CartProduct; quantity: number };

// Your products use different image fields in different places, so use this everywhere
export const getProductImage = (p: CartProduct) =>
  p.imageUrl || p.img || p.images?.[0] || "";

type CartState = {
  cartItems: CartItem[];
  isCartOpen: boolean;
  addItem: (item: CartProduct) => void;
  removeItem: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
};

const useCart = create<CartState>()(
  persist(
    (set) => ({
      cartItems: [],
      isCartOpen: false,

      addItem: (item) =>
        set((s) => {
          const exists = s.cartItems.some((c) => c.item._id === item._id);
          return {
            cartItems: exists
              ? s.cartItems.map((c) =>
                  c.item._id === item._id
                    ? { ...c, quantity: c.quantity + 1 }
                    : c
                )
              : [...s.cartItems, { item, quantity: 1 }],
          };
        }),

      removeItem: (id) =>
        set((s) => ({ cartItems: s.cartItems.filter((c) => c.item._id !== id) })),

      increaseQuantity: (id) =>
        set((s) => ({
          cartItems: s.cartItems.map((c) =>
            c.item._id === id ? { ...c, quantity: c.quantity + 1 } : c
          ),
        })),

      decreaseQuantity: (id) =>
        set((s) => ({
          cartItems: s.cartItems
            .map((c) =>
              c.item._id === id ? { ...c, quantity: c.quantity - 1 } : c
            )
            .filter((c) => c.quantity > 0),
        })),

      clearCart: () => set({ cartItems: [] }),
      setCartOpen: (open) => set({ isCartOpen: open }),
    }),
    { name: "cart", partialize: (s) => ({ cartItems: s.cartItems }) }
  )
);

export default useCart;