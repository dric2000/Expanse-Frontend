export interface User {
  id: number;
  username: string;
  email: string;
  age: number;
  profession: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  access: string;
  refresh: string;
}

export interface AuthState {
  user: User | null;
  access: string | null;
  refresh: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginFormProps {
  values: LoginCredentials;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  error?: string | null;
  className?: string;
}

/* Types pour les transactions */

export interface Transaction {
  id: number;
  text: string;
  amount: number;
  created_at: string;
}

export interface TransactionsState {
  items: Transaction[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface TransactionCredentials {
  text: string;
  amount: number;
}
