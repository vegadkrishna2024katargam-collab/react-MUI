import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: JSON.parse(localStorage.getItem('cart') || '[]')
  },
  reducers: {
    addToCart(state, action) {
      const item = state.items.find((product) => product._id === action.payload._id);
      if (item) item.quantity += action.payload.quantity || 1;
      else state.items.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    updateQuantity(state, action) {
      const item = state.items.find((product) => product._id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
      state.items = state.items.filter((product) => product.quantity > 0);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((product) => product._id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    clearCart(state) {
      state.items = [];
      localStorage.removeItem('cart');
    }
  }
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
