import { createSlice } from "@reduxjs/toolkit";

const getInitialState = () => {
   const saved = localStorage.getItem('basket')
   if (saved) return JSON.parse(saved)
   return {cards: [], totalPrice: 0}
}

const cardSlice = createSlice({
  name: "Card",
  initialState: getInitialState(),

  reducers: {
    addCard: (state, action) => {
      const newCard = action.payload;
      const exists = state.cards.find(card => card.id === newCard.id)
      
      if (exists){
        exists.quantity += 1
        state.totalPrice += exists.price 
      } else {
        state.cards.push({...newCard, quantity: 1})
        state.totalPrice += newCard.price 
      }
      
      localStorage.setItem('basket', JSON.stringify(state))
    },

    removeCard: (state, action) => {
      const toRemove = action.payload
      const exists = state.cards.find(card => card.id === toRemove.id)

      if(exists){
        if(exists.quantity > 1){
          exists.quantity -= 1
          state.totalPrice -= exists.price
        } else{
          state.cards = state.cards.filter(card => card.id !== toRemove.id)
          state.totalPrice -= exists.price
        }
      }
      localStorage.setItem('basket', JSON.stringify(state))
    },

   

  }
})

export const {addCard, removeCard} = cardSlice.actions;

export default cardSlice.reducer;