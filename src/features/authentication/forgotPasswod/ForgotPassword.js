import { Link } from "react-router-dom";

const ForgotPassword = ()=>{
    return(<>
        <div className="container vh-100 d-flex justify-content-center">
            {/* <div className="row"> */}
                <form className="align-self-center p-5 bg-light rounded shadow" >
                    <h2 className="text-center">Forgot Password ?</h2>

                    {/* <Link to={"/sign-up"} className="link-danger link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4"> Don't have an account ?</p></Link> */}
                    <p className="text-secondary form-text">Enter your email and we will send link to reset your password</p>
                    <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    {/* <div className="mb-3">
                        <label for="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1"/>
                    </div> */}


                    {/* <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                        <label className="form-check-label" for="exampleCheck1">Check me out</label>
                    </div> */}
                    <div className="text-center">
                        <button type="submit" className="btn btn-primary px-4">Submit</button>
                    </div>


                    <Link to={-1}> <button type="button" class="btn btn-outline-secondary">Back</button> </Link>
                    {/* <Link to={"/forgot-password"} className="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover text-center"><p className="mt-4">Frogot Password ?</p></Link> */}
                </form>

            {/* </div> */}
            
        </div>
    </>)
}

export default ForgotPassword;