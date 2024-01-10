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

                <div className={styles.btnWrapper}>
                    {mSideBar ?
                        <CgCloseO style={{fontSize:"2rem"}} onClick={handleSideBar} />
                        :
                        <RxHamburgerMenu style={{fontSize:"2rem"}} onClick={handleSideBar}/>
                    }
                </div>

                <a className={styles.navbarBrand} href="#">Demo</a>
                <div className="nav-item ">
                    <button type="button" class="btn btn-danger" onClick={handleLogOut}>Log Out</button>
                </div>
            </div>
        </nav>
    </>)
}

export default Nav