import React, { useEffect } from "react";
import Nav from "../components/nav/Nav";

import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// import { usersApiSelector } from "../features/home/usersApiSlice";
import { authenticationSelector,authenticationTokenSelector, getCurrentAuthUserAsync } from "../features/authentication/authenticationSlice";


// import SideBar from "../features/home/Sidebar";

import CustomSideBar from "../components/sidebar/CustomSideBar";
import AppLayout from "../components/appLayout/AppLayout";

const ProtectedRoutes = () => {
	// TODO: Use authentication token
	const dispatch = useDispatch();
	// const currentUser = JSON.parse(localStorage.getItem("user"));
	const currentUser = useSelector(authenticationSelector);
	// console.log(currentUser)
	// console.log(token);

	const token = localStorage.getItem("token") || null;
	console.log("Protected",currentUser);
	useEffect(()=>{
		if(!currentUser) dispatch(getCurrentAuthUserAsync(token));
	},[])
	
	return token ? <> 
							
							<AppLayout/>	
								
							</> : <Navigate to="/auth/login"  replace />;
};

export default ProtectedRoutes;