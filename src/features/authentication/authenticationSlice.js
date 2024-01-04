// import {createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { users } from "../../sampleData";

// const initialState = {
//     currentUser: JSON.parse(localStorage.getItem("user")) || null,
// }

// export const loginUserAsync = createAsyncThunk("authentication/loginUserAsync", 
//     async (arg)=>{
//         const {email, password} = arg;
//         const user = users.filter((user)=>{
//             if(user.emailaddress == email&& user.password == password){
//                 return user;
//             }
//         });

//         return user;
//     }
// )

// export const authenticationSlice = createSlice({
//     name: "authentication",
//     initialState: initialState,
//     reducers:{
//         logOut:(state, action)=>{
//             state.currentUser = null;
//             localStorage.setItem("user", null);
//         }
//     },extraReducers:(builder) =>{
//         builder.addCase(loginUserAsync.fulfilled, (state, action)=>{
//             const user = action.payload;
//             console.log("Async user", user);
//             state.currentUser = user;
//             localStorage.setItem("user", JSON.stringify(user));
            
//         })
//     }
// })

// export const authenticationReducer = authenticationSlice.reducer;
// export const actions = authenticationSlice.actions;

// export const authenticationSelector = (state) => state.authenticationReducer.currentUser;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { users } from "../../sampleData";

const initialState = {
  currentUser: JSON.parse(localStorage.getItem("user")!= null) || null,
};

export const loginUserAsync = createAsyncThunk(
  "authentication/loginUserAsync",
  async (arg) => {
    const { email, password } = arg;
    const user = users.find((user) => user.emailaddress === email && user.password === password);

    return user;
  }
);

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState: initialState,
  reducers: {
    logOut: (state, action) => {
      state.currentUser = null;
      localStorage.setItem("user", null);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUserAsync.fulfilled, (state, action) => {
      const user = action.payload;
      state.currentUser = user;
      console.log(state.currentUser);
      localStorage.setItem("user", JSON.stringify(user || null));
    });
  },
});

export const authenticationReducer = authenticationSlice.reducer;
export const actions = authenticationSlice.actions;

export const authenticationSelector = (state) => state.authenticationReducer.currentUser;
