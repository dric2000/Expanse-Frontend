import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from "@/slices/transactionSlice";
import type { AppDispatch, RootState } from "@/store";
import type { TransactionCredentials } from "@/types";
import { useDispatch, useSelector } from "react-redux";

export const useTransaction = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { items, status, error } = useSelector(
    (state: RootState) => state.transactions
  );

  const getTransactions = dispatch(fetchTransactions());

  const addTransaction = async (data: TransactionCredentials) => {
    await dispatch(createTransaction(data));
  };

  const editTransaction = async (
    id: number,
    data: Partial<TransactionCredentials>
  ) => {
    await dispatch(updateTransaction({ id, transactionData: data }));
  };

  const removeTransaction = async (id: number) => {
    await dispatch(deleteTransaction(id));
  };

  return {
    items,
    status,
    error,
    getTransactions,
    addTransaction,
    editTransaction,
    removeTransaction,
  };
};
