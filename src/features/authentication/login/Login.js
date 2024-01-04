import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
// import { actions,  } from "../authenticationSlice";
import { loginUserAsync } from "../authenticationSlice";
import {toast} from "react-toastify";   

const Login = ()=>{
    const [userDetails, setUser] = useState({});
    const dispatch = useDispatch();

    const handleLogin = (e)=>{
        e.preventDefault();
        if(!userDetails.email || !userDetails.password){
            toast("Please fill all the fields");
            return;
        }
        dispatch(loginUserAsync(userDetails));
        console.log(userDetails);
    }

    return(
        
        <>
        <div className="container vh-100 d-flex justify-content-center">
            {/* <div className="row"> */}
                <form onSubmit={handleLogin} className="align-self-center p-5 bg-light rounded shadow" >
                    <h2 className="text-center">Login</h2>

                    <Link to={"/sign-up"} className="link-danger link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4"> Don't have an account ?</p></Link>

                    <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input  type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                                onChange={(e)=> setUser({email: e.target.value, password: userDetails.password})}/>
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    <div className="mb-3">
                        <label for="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1"
                        onChange={(e)=> setUser({email: userDetails.email, password: e.target.value})}/>
                    </div>


                    {/* <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                        <label className="form-check-label" for="exampleCheck1">Check me out</label>
                    </div> */}
                    <div className="text-center">
                        <button type="submit" className="btn btn-primary px-4">Submit</button>
                    </div>

                    <Link to={"/forgot-password"} className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4">Frogot Password ?</p></Link>
                </form>

            {/* </div> */}
            
        </div>
           
            
        </>
    )
}

export default Login;