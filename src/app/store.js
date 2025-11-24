import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import { authenticationReducer } from '../features/authentication/authenticationSlice';
import { usersApiReducers } from '../features/home/usersApiSlice';
import { productsReducer } from '../features/products/productsSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    authenticationReducer,
    usersApiReducers,
    productsReducer
  },
});
