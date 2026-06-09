// 1. store.js creates the centralized Redux store.

// 2. cartSlice.js contains cart state,
// actions, and reducers.

// 3. Provider shares the Redux store
// across the React application.

// 4. useDispatch is used to update state.

// 5. useSelector is used to read state.

// 6. When dispatch(addToCart()) is called,
// Redux updates the store and all subscribed
// components automatically re-render.


// store.js
// Used for global state management.
// Multiple slice reducers can be combined here.

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});


// cartSlice.js
// Used for cart state management logic.

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      state.items.push(action.payload);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        item => item.id !== action.payload.id
      );
    },
  },
});

export const { addToCart, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;

// main.jsx
// Provider is used to share Redux store
// to all child components.

import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";

import App from "./App";
import { store } from "./store";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <Provider store={store}>
    <App />
  </Provider>
);

// Product.jsx
// Used to update cart state.

import React from "react";

import { useDispatch } from "react-redux";

import { addToCart } from "./cartSlice";

function Product() {
  const dispatch = useDispatch();

  const product = {
    id: "001",
    name: "Samsung Mobile",
  };

  const updateCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div>
      <h2>{product.name}</h2>

      <button onClick={updateCart}>
        Add To Cart
      </button>
    </div>
  );
}

export default Product;

// Cart.jsx
// Used to read and update cart data.

import React from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { removeFromCart } from "./cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.items
  );

  return (
    <div>
      <h1>Cart Items</h1>

      {cartItems.map(item => (
        <div key={item.id}>
          <p>{item.name}</p>

          <button
            onClick={() =>
              dispatch(removeFromCart(item.id))
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;