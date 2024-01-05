import { Outlet, Link, NavLink, Navigate, useNavigate } from "react-router-dom"
import { actions } from "../authentication/authenticationSlice"
import { useDispatch, useSelector } from "react-redux"
const Nav = ()=>{
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogOut = ()=>{
        dispatch(actions.logOut());
        navigate("/auth/login");
    }
    return(<>
        <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom border-body" data-bs-theme="dark">
        <div className="container-fluid">
            <a className="navbar-brand" href="#">Demo</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse d-lg-flex justify-content-lg-between" id="navbarNav">
            <ul className="navbar-nav">
                <li className="nav-item">
                <NavLink to="/" className="nav-link " aria-current="page">Home</NavLink>
                </li>
                <li className="nav-item">
                <NavLink to="/features" className="nav-link" href="#">Features</NavLink>
                </li>
                <li className="nav-item">
                <NavLink to="/pricing" className="nav-link" href="#">Pricing</NavLink>
                </li>

                {/* <li className="nav-item">
                <NavLink className="nav-link disabled" aria-disabled="true">Disabled</NavLink>
                </li> */}
                
            </ul>
            <div className="nav-item ">
                {/* <NavLink className="nav-link" to="/auth/login" onClick={handleLogOut}>Log Out</NavLink> */}
                <button type="button" class="btn btn-danger"  onClick={handleLogOut}>Log Out</button>
            </div>
            </div>
        </div>
        </nav>
    </>)
}

export default Nav