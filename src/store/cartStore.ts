import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Artwork } from "@/data/artworks";

export interface CartItem {
  artwork: Artwork;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (artwork: Artwork) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (artwork) => {
        const existing = get().items.find((i) => i.artwork.id === artwork.id);
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.artwork.id === artwork.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { artwork, quantity: 1 }],
          }));
        }
        set({ isOpen: true });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.artwork.id !== id),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.artwork.id === id ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      total: () =>
        get().items.reduce(
          (sum, item) => sum + item.artwork.price * item.quantity,
          0
        ),

      count: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: "arteva-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
