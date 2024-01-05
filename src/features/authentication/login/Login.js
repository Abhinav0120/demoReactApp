import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { actions,  } from "../authenticationSlice";
import { loginUserAsync } from "../authenticationSlice";
import {toast} from "react-toastify";
import { authenticationSelector } from "../authenticationSlice";

const Login = ()=>{
    const [userDetails, setUser] = useState({});
    const dispatch = useDispatch();
    const currentUser = useSelector(authenticationSelector);
    const navigate = useNavigate();

    const handleLogin = (e)=>{
        e.preventDefault();
        if(!userDetails.email || !userDetails.password){
            toast("Please fill all the fields");
            return;
        }
        dispatch(loginUserAsync({userDetails, navigate}));
        // console.log(userDetails);
    }

    return(
        <>
        {/* { 
        console.log("current user",currentUser)
        
        } */}
        <div className="container vh-100 d-flex justify-content-center">
            {/* <div className="row"> */}
                <form onSubmit={handleLogin} className="align-self-center p-5 bg-light rounded shadow" >
                    <h2 className="text-center">Login</h2>

                    <Link to={"/auth/login/sign-up"} className="link-danger link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4"> Don't have an account ?</p></Link>

                    <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input  type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={userDetails.email}
                                onChange={(e)=> setUser({email: e.target.value, password: userDetails.password})}/>
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    <div className="mb-3">
                        <label for="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1" value={userDetails.password}
                        onChange={(e)=> setUser({email: userDetails.email, password: e.target.value})}/>
                    </div>

                    <div className="text-center">
                        <button type="submit" className="btn btn-primary px-4">Submit</button>
                    </div>

                    <Link to={"/auth/login/forgot-password"} className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4">Frogot Password ?</p></Link>
                </form>

            {/* </div> */}
            
        </div>
           
            
        </>
    )
}

export default Login;