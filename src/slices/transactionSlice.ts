import { transactionsAPI } from "@/api";
import type { TransactionCredentials, TransactionsState } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: TransactionsState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchTransactions",
  async () => {
    try {
      const response = transactionsAPI.getAll();
      return response;
    } catch (error) {
      console.log(error);
    }
  }
);

export const createTransaction = createAsyncThunk(
  "transactions/addTransaction",
  async (transactionData: TransactionCredentials) => {
    const response = transactionsAPI.create(transactionData);
    return response;
  }
);

export const updateTransaction = createAsyncThunk(
  "transactions/updateTransaction",
  async ({
    id,
    transactionData,
  }: {
    id: number;
    transactionData: Partial<TransactionCredentials>;
  }) => {
    const response = transactionsAPI.update(id, transactionData);
    return response;
  }
);

export const deleteTransaction = createAsyncThunk(
  "transactions/deleteTransaction",
  async (id: number) => {
    const response = transactionsAPI.delete(id);
    return response;
  }
);

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Récupération de toutes les transactions

      .addCase(fetchTransactions.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Ajout d'une nouvelle transaction

      .addCase(createTransaction.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      .addCase(createTransaction.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Mise à jour d'une transaction

      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(updateTransaction.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Suppression d'une transaction

      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id
        );
      })

      .addCase(deleteTransaction.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export default transactionsSlice.reducer;
