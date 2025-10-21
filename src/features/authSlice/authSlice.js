import { createSlice } from "@reduxjs/toolkit";
import { use } from "react";

const getInitialState = () => {
  const saved = localStorage.getItem('user')
  const isLogged = JSON.parse( localStorage.getItem('isLogged'))

  if (!isLogged && saved){
     const user = JSON.parse(saved)  
     return {value: false, verDetails: user.verDetails, name: user.name}
  } else if(saved) {
    const user = JSON.parse(saved)
    return {value: true, verDetails: user.verDetails, name: user.name}
  }



  return {value: false, verDetails: [], name: []}
}

export const authSlice = createSlice({
  name: 'confirmUser',
  initialState : getInitialState(),

  reducers:{
    isLogged: (state, action) => {      
      const newUser = action.payload
      state.verDetails.push({...newUser})
      state.name.push(newUser.name)
      localStorage.setItem("user", JSON.stringify(state))
    },

    Logged: (state) => {
      state.value = true
      localStorage.setItem("isLogged", JSON.stringify(state.value))
    },

    unLogg: (state) => {
      state.value = false
      localStorage.setItem("isLogged", JSON.stringify(state.value))
    }
  }
})

export const {isLogged, Logged, unLogg} = authSlice.actions

export default authSlice.reducer