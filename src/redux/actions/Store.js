import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../actions/AuthSlice.js";
import bookReducer from "../actions/BookSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        books: bookReducer,
    },
});

export default store;