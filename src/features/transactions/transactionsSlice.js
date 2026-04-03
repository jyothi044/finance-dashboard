import { createSlice } from '@reduxjs/toolkit';
import { mockTransactions } from '../../data/mockTransactions';

const saved = localStorage.getItem('transactions');
const initialTransactions = saved ? JSON.parse(saved) : mockTransactions;

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: initialTransactions,
  },
  reducers: {
    addTransaction: (state, action) => {
      state.items.unshift(action.payload);
      localStorage.setItem('transactions', JSON.stringify(state.items));
    },
    updateTransaction: (state, action) => {
      const idx = state.items.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
      localStorage.setItem('transactions', JSON.stringify(state.items));
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
      localStorage.setItem('transactions', JSON.stringify(state.items));
    },
    resetTransactions: (state) => {
      state.items = mockTransactions;
      localStorage.removeItem('transactions');
    },
  },
});

export const { addTransaction, updateTransaction, deleteTransaction, resetTransactions } = transactionsSlice.actions;
export default transactionsSlice.reducer;
