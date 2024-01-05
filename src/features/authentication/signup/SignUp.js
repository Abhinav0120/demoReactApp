import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signUpUserAsync, authenticationSelector } from "../authenticationSlice";
import { useDispatch, useSelector } from "react-redux";
const SignUp = ()=>{
    const [userDetails, setUserDetails] = useState({});
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentUser = useSelector(authenticationSelector)


    const handleSignUp = (e)=>{
        e.preventDefault();
        dispatch(signUpUserAsync({userDetails, navigate}));

    }

    return(
        <>
            {console.log(userDetails)}
            <div className="container vh-100 d-flex justify-content-center">
                {/* <div className="row"> */}
                    <form onSubmit={handleSignUp} className="align-self-center p-5 bg-light rounded shadow" >
                        <h2 className="text-center">SignUp</h2>

                        <Link to={"/auth/login"} className="link-success link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4"> Already have an account ?</p></Link>

                        <div className="mb-3">
                            <label for="exampleInputUserName1" className="form-label">User Name</label>
                            <input type="text" className="form-control" id="exampleInputUserName1" 
                            onChange={(e)=> setUserDetails({username : e.target.value, emailaddress: userDetails.emailaddress, password: userDetails.password})}/>

                        </div>

                        <div className="mb-3">
                            <label for="exampleInputEmail1" className="form-label">Email address</label>
                            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                            onChange={(e)=> setUserDetails({username : userDetails.username, emailaddress: e.target.value, password: userDetails.password})}/>
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div className="mb-3">
                            <label for="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" className="form-control" id="exampleInputPassword1"
                            onChange={(e)=> setUserDetails({username : userDetails.username, emailaddress: userDetails.emailaddress, password: e.target.value})}/>

                        </div>

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary px-4">Submit</button>
                        </div>

                    </form>

                {/* </div> */}
                
            </div>
        
        </>
    )
}

export default SignUp;