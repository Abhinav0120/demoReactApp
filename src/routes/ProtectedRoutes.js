import React from "react";
import Nav from "../features/home/Nav";

import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
	// TODO: Use authentication token
	const currentUser = localStorage.getItem("user");

	return currentUser ? <> <Nav /> <Outlet /> </> : <Navigate to="/login"  replace />;
};

export default ProtectedRoutes;