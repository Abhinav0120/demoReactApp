import React, { useEffect } from "react";

import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authenticationSelector, getCurrentAuthUserAsync } from "../features/authentication/authenticationSlice";

import AppLayout from "../components/appLayout/AppLayout";

const ProtectedRoutes = () => {
	// TODO: Use authentication token
	const dispatch = useDispatch();
	// const currentUser = JSON.parse(localStorage.getItem("user"));
	const currentUser = useSelector(authenticationSelector);
	
	const token = localStorage.getItem("token") || null;
	console.log("Protected",currentUser);
	useEffect(()=>{
		if(!currentUser) {
			dispatch(getCurrentAuthUserAsync(token))
		};
	},[])
	
	return token ? <> 
							
							<AppLayout/>	
								
							</> : <Navigate to="/auth/login"  replace />;
};

export default ProtectedRoutes;