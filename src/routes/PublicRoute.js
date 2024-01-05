import { Navigate, Outlet } from "react-router-dom";
const PublicRoute = () => {
    const currentUser = JSON.parse(localStorage.getItem("user"));
    return currentUser ? <Navigate to="/"/> : <Outlet />
}

export default PublicRoute;