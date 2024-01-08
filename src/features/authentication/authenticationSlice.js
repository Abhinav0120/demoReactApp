import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { users } from "../../sampleData";
import { toast } from "react-toastify";

// localStorage.setItem("users", JSON.stringify(users));
const users = JSON.parse(localStorage.getItem("users"));
const localUser = localStorage.getItem("user");
const initialState = {
  currentUser: localUser? JSON.parse(localUser) : null,
};

export const loginUserAsync = createAsyncThunk( 
  "authentication/loginUserAsync",
  async (arg) => {
    const { userDetails, navigate} = arg;
    const user = users.find((user) => user.emailaddress === userDetails.email && user.password === userDetails.password);
    if(!user){
        toast("Wrong User Name or Password");
    }else{
        toast("You are In!");
        navigate("/");
    };
    return user;
  }
);

export const signUpUserAsync = createAsyncThunk(
    "authentication/signUpUserAsync",
    async (arg) =>{
        const {userDetails, navigate} = arg;
        userDetails.id = users.length+1;
        const user = users.find((user) => user.emailaddress === userDetails.emailaddress);
        if(user){
            toast("User with same Email Id is Present!");
            return null
        }
        users.push(userDetails);
        toast("You Have Signed Up successfully !");
        navigate("/");
        localStorage.setItem("users",JSON.stringify(users));
        console.log(users);
        return userDetails;
    }
)

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState: initialState,
  reducers: {
    logOut: (state, action) => {
      state.currentUser = null;
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUserAsync.fulfilled, (state, action) => {
      const user = action.payload;
      state.currentUser = user;
    //   console.log(state.currentUser);
      if(user) localStorage.setItem("user", JSON.stringify(user));
    }).addCase(signUpUserAsync.fulfilled, (state, action) => {
        const user = action.payload;
        state.currentUser = user;
        console.log(state.currentUser);
        if(user) localStorage.setItem("user", JSON.stringify(user));
    });
  },
});

export const authenticationReducer = authenticationSlice.reducer;
export const actions = authenticationSlice.actions;

export const authenticationSelector = (state) => state.authenticationReducer.currentUser;
