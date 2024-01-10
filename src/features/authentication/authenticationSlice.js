import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { users } from "../../sampleData";
import { toast } from "react-toastify";
import axios from "axios";

// localStorage.setItem("users", JSON.stringify(users));
const users = JSON.parse(localStorage.getItem("users"));
const localUser = localStorage.getItem("user");
const token = localStorage.getItem("token");
const initialState = {
  currentUser: null,
};

export const loginUserAsync = createAsyncThunk(
  "authentication/loginUserAsync",
  async (arg) => {
    const { userDetails, navigate } = arg;
    // const user = users.find((user) => user.emailaddress === userDetails.email && user.password === userDetails.password);
    // if(!user){
    //     toast("Wrong User Name or Password");
    // }else{
    //     toast("You are In!");
    //     navigate("/");
    // };
    // return user;

    //  getting user from Api call
    try {
      const response = await axios.post('https://dummyjson.com/auth/login', {
                              username: userDetails.email,
                              password: userDetails.password,
                            })

      console.log("response", response);
      toast("You are In!");
      navigate("/");
      return response.data;

    } catch (error) {
      console.log(error);
      throw error;
    }

  }
);

export const signUpUserAsync = createAsyncThunk(
  "authentication/signUpUserAsync",
  async (arg) => {
    const { userDetails, navigate } = arg;
    userDetails.id = users.length + 1;
    const user = users.find((user) => user.emailaddress === userDetails.emailaddress);
    if (user) {
      toast("User with same Email Id is Present!");
      return null
    }
    users.push(userDetails);
    toast("You Have Signed Up successfully !");
    navigate("/");
    localStorage.setItem("users", JSON.stringify(users));
    console.log(users);
    return userDetails;
  }
)

export const getCurrentAuthUserAsync = createAsyncThunk(
  "authentication/getCurrentAuthUserAsync",
  async (arg) => {
    const token = arg; 
    try{
      const response = await axios.get('https://dummyjson.com/auth/me', { 'headers': { 'Authorization': token } });
      console.log("authenticated user",response);
      return response.data;
    }catch(error){
      throw error;
    }
    
  }
)

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState: initialState,
  reducers: {
    logOut: (state, action) => {
      state.currentUser = null;
      // localStorage.removeItem("user");
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUserAsync.fulfilled, (state, action) => {
    
      const user = action.payload;
      state.currentUser = user;
      console.log("token", state.token);
      localStorage.setItem("token", user.token);

    }).addCase(signUpUserAsync.fulfilled, (state, action) => {
      const user = action.payload;
      state.currentUser = user;
      console.log(state.currentUser);
      if (user) localStorage.setItem("user", JSON.stringify(user));
    }).addCase(getCurrentAuthUserAsync.fulfilled,(state, action)=>{
      const user = action.payload;
      state.currentUser = user;
      console.log("new user",user);
      console.log("currentUser:", state.currentUser);
    }).addCase(getCurrentAuthUserAsync.rejected, (state, action) => {
      // Handle getCurrentUser error here
      console.error("Failed to get current user:", action.error.message);
      localStorage.removeItem("token");
      // You can choose to toast an error message or handle it in another way.
    });
  },
});

export const authenticationReducer = authenticationSlice.reducer;
export const actions = authenticationSlice.actions;

export const authenticationSelector = (state) => state.authenticationReducer.currentUser;
// export const authenticationTokenSelector = (state) => state.authenticationReducer.token;
