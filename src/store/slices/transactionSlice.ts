import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { transactionService, TopUpData, TransactionData } from '../../api/services';

interface Transaction {
  invoice_number: string;
  transaction_type: string;
  description: string;
  total_amount: number;
  created_on: string;
}

interface TransactionState {
  balance: number;
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  offset: number;
}

const initialState: TransactionState = {
  balance: 0,
  transactions: [],
  loading: false,
  error: null,
  hasMore: true,
  offset: 0,
};

export const fetchBalance = createAsyncThunk(
  'transaction/fetchBalance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await transactionService.getBalance();
      return response.data.data.balance;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch balance');
    }
  }
);

export const topUp = createAsyncThunk(
  'transaction/topUp',
  async (data: TopUpData, { rejectWithValue }) => {
    try {
      const response = await transactionService.topUp(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Top up failed');
    }
  }
);

export const createTransaction = createAsyncThunk(
  'transaction/createTransaction',
  async (data: TransactionData, { rejectWithValue }) => {
    try {
      const response = await transactionService.createTransaction(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Transaction failed');
    }
  }
);

export const fetchTransactionHistory = createAsyncThunk(
  'transaction/fetchTransactionHistory',
  async ({ offset, limit }: { offset: number; limit: number }, { rejectWithValue }) => {
    try {
      const response = await transactionService.getTransactionHistory(offset, limit);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch transaction history');
    }
  }
);

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    clearTransactionError: (state) => {
      state.error = null;
    },
    resetTransactions: (state) => {
      state.transactions = [];
      state.offset = 0;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBalance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
      })
      .addCase(fetchBalance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(topUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(topUp.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(topUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTransaction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchTransactionHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionHistory.fulfilled, (state, action) => {
        state.loading = false;
        const newRecords = action.payload.records;
        state.transactions = [...state.transactions, ...newRecords];
        state.hasMore = newRecords.length > 0;
        state.offset += newRecords.length;
      })
      .addCase(fetchTransactionHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearTransactionError, resetTransactions } = transactionSlice.actions;
export default transactionSlice.reducer;
