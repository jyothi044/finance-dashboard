import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date-desc',
    dateRange: { from: '', to: '' },
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setCategory: (state, action) => { state.category = action.payload; },
    setType: (state, action) => { state.type = action.payload; },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    setDateRange: (state, action) => { state.dateRange = action.payload; },
    resetFilters: (state) => {
      state.search = '';
      state.category = 'All';
      state.type = 'All';
      state.sortBy = 'date-desc';
      state.dateRange = { from: '', to: '' };
    },
  },
});

export const { setSearch, setCategory, setType, setSortBy, setDateRange, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
