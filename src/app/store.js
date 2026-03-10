// import { configureStore } from "@reduxjs/toolkit";
// // import counterReducer from "../features/counterSlice";
// import rootReducer from "../features/counterSlice";

// const store = configureStore({
// //   reducer: {
// //     counter: counterReducer
// //   }

//   reducer: rootReducer
// });

// export default store;

// import { configureStore } from '@reduxjs/toolkit';
// import { userApi } from './services/userApi';

// export const store = configureStore({
//   reducer: {
//     [userApi.reducerPath]: userApi.reducer,
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(userApi.middleware),
// });


import { configureStore } from "@reduxjs/toolkit";
import { userApi } from "../services/UserApi";
import rootReducer from "../features/counterSlice";

const store = configureStore({
  reducer: {
    reducer: rootReducer,          // normal RTK slice
    [userApi.reducerPath]: userApi.reducer,  // RTK Query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

export default store;
