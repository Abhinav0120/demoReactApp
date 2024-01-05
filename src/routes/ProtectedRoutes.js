import React from "react";
import Nav from "../features/home/Nav";

import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
	// TODO: Use authentication token
	const currentUser = JSON.parse(localStorage.getItem("user"));
	console.log(currentUser)

	return currentUser ? <> <Nav /> <Outlet /> </> : <Navigate to="/auth/login"  replace />;
};

export default ProtectedRoutes;