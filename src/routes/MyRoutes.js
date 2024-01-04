import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../features/authentication/login/Login";
import ForgotPassword from "../features/authentication/forgotPasswod/ForgotPassword";
import SignUp from "../features/authentication/signup/SignUp";
const browserRouter = createBrowserRouter([
    {
        path: "/",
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