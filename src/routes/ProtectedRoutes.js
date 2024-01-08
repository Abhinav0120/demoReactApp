import React from "react";
import Nav from "../components/nav/Nav";

import { Navigate, Outlet } from "react-router-dom";

// import SideBar from "../features/home/Sidebar";

import CustomSideBar from "../components/sidebar/CustomSideBar";
import AppLayout from "../components/appLayout/AppLayout";

const ProtectedRoutes = () => {
	// TODO: Use authentication token
	const currentUser = JSON.parse(localStorage.getItem("user"));
	console.log(currentUser)

	return currentUser ? <> 
							{/* <Nav />  
							<div style={{height: "92%", display: "flex"}}>
									<CustomSideBar />
									<Outlet /> 
								
							</div> */}
							
							<AppLayout/>
								
							</> : <Navigate to="/auth/login"  replace />;
};

export default ProtectedRoutes;