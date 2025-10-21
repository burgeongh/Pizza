import { configureStore } from "@reduxjs/toolkit";
import authReducer  from "../features/authSlice/authSlice";
import dataReducer from "../features/data/dataSlice"
import basketReducer  from "../features/cardSlice/cardSlice";

export const store = configureStore({
  reducer: {
    verification: authReducer,
    data: dataReducer,
    basket: basketReducer,
  }
})


