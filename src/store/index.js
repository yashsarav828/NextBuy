import { configureStore } from '@reduxjs/toolkit';
import itemsReducer from './itemSlice';
import bagReducer from './bagslice'

const store = configureStore({
  reducer: {
    items: itemsReducer,
    bag : bagReducer,
    }
});

export default store;