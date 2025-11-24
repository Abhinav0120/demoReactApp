import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from "../features/authentication/login/Login";
import ForgotPassword from "../features/authentication/forgotPasswod/ForgotPassword";
import SignUp from "../features/authentication/signup/SignUp";

import Home from "../features/home/Home";
import Features from "../features/sampleFeatures/Features";
import Pricing from "../features/sampleFeatures/Pricing";
import Products from "../features/products/Products";
// import Nav from "../features/home/Nav";
import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoute from "./PublicRoute";

const browserRouter = createBrowserRouter([

    {
        path: "/",
        element: <ProtectedRoutes />,
        children:[
            {
                index: true,    
                element: <Home />
            },
            {
                path: "/features",
                element: <Features />
            },
            {
                path: "/Pricing",
                element: <Pricing />
            },
            {
                path: "/Products",
                element: <Products/>
            }
        ]
    },
    {
        path: "/auth/login",
        element: <PublicRoute />,
        children:[
            {
                index: true,
                element: <Login />,
            },
            {
                path: "forgot-password",
                element: <ForgotPassword />
            },
            {   
                path: "sign-up",
                element: <SignUp />
        
            }
        ]
    },
    
])

const MyRoutes = ()=>{
    return(
    <>
        <RouterProvider router={browserRouter}/>
    </>
    )
}

export default MyRoutes;