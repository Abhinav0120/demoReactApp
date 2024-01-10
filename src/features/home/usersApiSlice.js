import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
    allUsers : null,
}

export const fetchUsersFromApiAsync = createAsyncThunk(
    "usersApiSlice/fetchUsersFromApiAsync",
    async(arg)=>{
        try{
            // const response =  await fetch("https://jsonplaceholder.typicode.com/users");
            // console.log(response);
            // return response.json();
            return JSON.parse(localStorage.getItem("allUsers"));
        }
        catch (error){
            const errorMessage = error.message;
            toast(errorMessage);
            throw error;
        }
    }
)


export const usersApiSlice = createSlice({
    name: "users",
    initialState: initialState,
    reducers: {
        editUser: (state, action)=>{
            const newUser = action.payload;
            state.allUsers = state.allUsers.map((user)=> {
               return user.id == newUser.id ? newUser : user;
            })
            console.log("Changed User:", state.allUsers);
        },
        deleteUser: (state, action)=>{
            const id = action.payload;
            state.allUsers = state.allUsers.filter((user)=> user.id != id);
            console.log("Deleted user list:", state.allUsers);
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchUsersFromApiAsync.fulfilled,(state, action)=>{
            const users = action.payload;
            console.log(users); 
            state.allUsers = users;
        })
    }
})  

export const usersApiReducers =  usersApiSlice.reducer;
export const actions = usersApiSlice.actions;

export const  usersApiSelector = (state) => state.usersApiReducers.allUsers;