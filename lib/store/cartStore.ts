import { create } from "zustand";

export interface CartItem {
  id: string;
  name: string;
  price: number | null;
  qty: number;
  notes?: string;
  isMarketPrice: boolean;
  isGrilled?: boolean;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  notes: string;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  setNotes: (notes: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  notes: "",
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          ),
          isOpen: true,
        };
      }
      return {
        items: [...state.items, { ...item, qty: 1 }],
        isOpen: true,
      };
    }),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  updateQty: (id, qty) =>
    set((state) => ({
      items:
        qty <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    })),
  setNotes: (notes) => set({ notes }),
  clearCart: () => set({ items: [], notes: "" }),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + (i.price ?? 0) * i.qty, 0);

export const cartHasMarketPriceItems = (items: CartItem[]) =>
  items.some((i) => i.isMarketPrice);

export const cartTotalCount = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.qty, 0);
