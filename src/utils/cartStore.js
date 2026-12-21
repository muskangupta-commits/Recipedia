import { createSlice } from "@reduxjs/toolkit";

const cartStore = createSlice({
  name: "cart",
  initialState: {
    items: [],
    addItems: false,
  },
  reducers: {
    addItems: (state, action) => {
      const incomingId = action.payload?.card?.info?.id;
      const existing = state.items.find(
        (item) => item?.card?.info?.id === incomingId
      );
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    incrementItem: (state, action) => {
      const existing = state.items.find(
        (item) => item?.card?.info?.id === action.payload
      );
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      }
    },
    decrementItem: (state, action) => {
      const idx = state.items.findIndex(
        (item) => item?.card?.info?.id === action.payload
      );
      if (idx !== -1) {
        const currentQty = state.items[idx].quantity || 1;
        if (currentQty > 1) {
          state.items[idx].quantity = currentQty - 1;
        } else {
          state.items.splice(idx, 1);
        }
      }
    },
    removeItemById: (state, action) => {
      state.items = state.items.filter(
        (item) => item?.card?.info?.id !== action.payload
      );
    },
    removeItems: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      state.items.length = 0;
    },
    showAddItems: (state) => {
      state.addItems = !state.addItems;
    },
  },
});

export const {
  addItems,
  incrementItem,
  decrementItem,
  removeItemById,
  removeItems,
  clearCart,
  showAddItems,
} = cartStore.actions;

export default cartStore.reducer;
