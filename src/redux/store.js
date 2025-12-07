import { configureStore } from '@reduxjs/toolkit';
import restaurantReducer from './slices/restaurantSlice.js';
import cartReducer from './slices/cartSlice.js';
import searchReducer from './slices/searchSlice.js';

export const store = configureStore({
    reducer: {
        restaurants: restaurantReducer,
        cart: cartReducer,
        search: searchReducer,
    },
});