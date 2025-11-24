import { createSlice } from '@reduxjs/toolkit';

const itemSlice = createSlice({
  name: 'items',
  initialState: [],
  reducers: {
    addInitialItems(state, action) {
  if (state.length === 0) {
    return action.payload;
  }
  return state; // prevent unnecessary updates
}
  }
});

export const itemsAction = itemSlice.actions;
export default itemSlice.reducer; 