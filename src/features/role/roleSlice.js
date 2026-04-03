import { createSlice } from '@reduxjs/toolkit';

const roleSlice = createSlice({
  name: 'role',
  initialState: {
    current: localStorage.getItem('role') || 'admin',
  },
  reducers: {
    setRole: (state, action) => {
      state.current = action.payload;
      localStorage.setItem('role', action.payload);
    },
  },
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;
