import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import cartReducer from "../features/cart/cartSlice";
import userReducer from "../features/users/userSlice";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    cart: cartReducer,
    users: userReducer,
  },
});
