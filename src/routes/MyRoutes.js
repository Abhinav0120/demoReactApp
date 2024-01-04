import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../features/authentication/login/Login";
import ForgotPassword from "../features/authentication/forgotPasswod/ForgotPassword";
import SignUp from "../features/authentication/signup/SignUp";
import Home from "../features/home/Home";
// import Nav from "../features/home/Nav";
import ProtectedRoutes from "./ProtectedRoutes";

const browserRouter = createBrowserRouter([

    {
        path: "/",
        element: <ProtectedRoutes />,
        children:[
            {
                index: true,
                element: <Home />
            }
        ]
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/forgot-password",
        element: <ForgotPassword />
    },
    {
        path: "/sign-up",
        element: <SignUp />

    }
])

const MyRoutes = ()=>{
    return(
    <>
        <RouterProvider router={browserRouter}/>
    </>
    )
}

export default MyRoutes;