import { createSlice } from "@reduxjs/toolkit";
import { STORAGE_KEYS, readStorage, writeStorage } from "../../utils/storage";

const initialState = {
  items: readStorage(STORAGE_KEYS.CART, []),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingProduct = state.items.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existingProduct) {
        existingProduct.quantity = (existingProduct.quantity || 1) + 1;
      } else {
        state.items.push({
          ...product,
          quantity: product.quantity || 1,
        });
      }
      writeStorage(STORAGE_KEYS.CART, state.items);
    },

    decrementCartQuantity: (state, action) => {
      const existing = state.items.find(
        (item) => String(item.id) === String(action.payload)
      );
      if (!existing) return;
      if ((existing.quantity || 1) > 1) {
        existing.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (item) => String(item.id) !== String(action.payload)
        );
      }
      writeStorage(STORAGE_KEYS.CART, state.items);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload)
      );
      writeStorage(STORAGE_KEYS.CART, state.items);
    },

    clearCart: (state) => {
      state.items = [];
      writeStorage(STORAGE_KEYS.CART, state.items);
    },
  },
});

export const {
  addToCart,
  decrementCartQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
