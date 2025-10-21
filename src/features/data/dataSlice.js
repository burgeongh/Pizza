import { createSlice } from "@reduxjs/toolkit";
import { pizzas as initialPizzas } from "../../data/pizzas";


const dataSlice = createSlice({
  name: 'Pizzas',
  initialState: {
    items: initialPizzas
  },

  reducers:{
    
  }
})

export const {} = dataSlice.actions

export default dataSlice.reducer