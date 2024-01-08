import { Outlet, Link, NavLink, Navigate, useNavigate } from "react-router-dom"
import { actions } from "../../features/authentication/authenticationSlice"
import { useDispatch, useSelector } from "react-redux"

import { CgCloseO } from "react-icons/cg";
import { RxHamburgerMenu } from "react-icons/rx";

import styles from "./nav.module.css";

const Nav = ({ mSideBar, setmSideBar }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogOut = () => {
        dispatch(actions.logOut());
        navigate("/auth/login");
    }

    const handleSideBar=()=>{
        setmSideBar(mSideBar = !mSideBar);
        console.log(mSideBar);
    }
    return (<>
        <nav className={`navbar navbar-expand-lg ${styles.navMystyle}`} data-bs-theme="light">
            <div className="container-fluid">

                {/* side bar togller */}

                {/* <button class="btn btn-dark" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling">
                <span className="navbar-toggler-icon"></span>
            </button> */}

                <div className={styles.btnWrapper}>
                    {mSideBar ?
                        // <img className={styles.closeBtn} src="https://cdn-icons-png.flaticon.com/128/9974/9974058.png" 
                        // onClick={handleSideBar}/>
                        <CgCloseO style={{fontSize:"2rem"}} onClick={handleSideBar} />
                        :
                        // <img className={styles.openBtn} src="https://cdn-icons-png.flaticon.com/128/3388/3388823.png" 
                        // onClick={handleSideBar}/>
                        <RxHamburgerMenu style={{fontSize:"2rem"}} onClick={handleSideBar}/>
                    }
                </div>

                <a className={styles.navbarBrand} href="#">Demo</a>
                {/* <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button> */}
                {/* <div className="collapse navbar-collapse d-lg-flex justify-content-lg-between" id="navbarNav">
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

                <li className="nav-item">
                <NavLink className="nav-link disabled" aria-disabled="true">Disabled</NavLink>
                </li>
                
            </ul>
            
            </div> */}

                <div className="nav-item ">
                    {/* <NavLink className="nav-link" to="/auth/login" onClick={handleLogOut}>Log Out</NavLink> */}
                    <button type="button" class="btn btn-danger" onClick={handleLogOut}>Log Out</button>
                </div>
            </div>
        </nav>
    </>)
}

export default Nav