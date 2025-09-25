import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../src/slices/authSlice";
import transactionsReducer from "../src/slices/transactionSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
