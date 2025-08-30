export const domain = "http://82.112.241.233:2600";
import { create } from "zustand";

const useStore = create((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
  updateBears: (newBears) => set({ bears: newBears }),
}));

export const toggleCartModal = create((set) => ({
  index: false,
  openModal: () => set({ index: true }),
  closeModal: () => set({ index: false }),
}));

export const Cart = create((set) => ({
  cartContent: [],
  addToCart: (product) =>
    set((state) => {
      let copy = null;
      let productIndex = state.cartContent.findIndex(
        (el) => el.documentId == product.documentId
      );
      if (productIndex == -1) {
        copy = [...state.cartContent, { ...product, qty: 1 }];
      } else {
        copy = [...state.cartContent];
        copy[productIndex].qty++;
      }
      return { cartContent: copy };
    }),
  deleteFromCart: (index) =>
    set((state) => {
      let copy = [...state.cartContent];
      copy.splice(index, 1);
      return { cartContent: copy };
    }),
  incQty: (index) =>
    set((state) => {
      let copy = [...state.cartContent];
      copy[index].qty++;
      return { cartContent: copy };
    }),
  decQty: (index) =>
    set((state) => {
      let copy = [...state.cartContent];
      if (copy[index].qty > 1) {
        copy[index].qty--;
      }

      return { cartContent: copy };
    }),
  clearCart: () => set({ cartContent: [] }),
}));
