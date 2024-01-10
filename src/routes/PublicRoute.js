import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { authenticationSelector,  } from "../features/authentication/authenticationSlice";
const PublicRoute = () => {
	const token = localStorage.getItem("token");

    return token ? <Navigate to="/"/> : <Outlet />
}

export default PublicRoute;