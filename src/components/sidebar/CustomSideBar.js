import styles from "./customSidebar.module.css"
import { NavLink } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import { LuTableProperties } from "react-icons/lu";
import { HiMiniCurrencyDollar } from "react-icons/hi2";
import { TbCloudSearch } from "react-icons/tb";
import { FaProductHunt } from "react-icons/fa";

const CustomSideBar = ({ mSideBar }) => {
    return (<>

        <div class={mSideBar ? styles.mSideBar : styles.sidebar}>
            <ul className={styles.navList}>
                <div id={styles.sideBarTop}>
                    <p>Explore</p>
                    <TbCloudSearch style={{ fontSize: "2rem" }} />
                </div>
                <li className={styles.navItem}>
                    <NavLink to="/" className={({ isActive, isPending }) =>
                        isPending ? `${styles.navLink}` : isActive ? `${styles.activeNavLink}` : `${styles.navLink}`} aria-current="page">
                        <AiFillHome />
                        <span> Home </span>
                    </NavLink>
                </li>
                <li className={styles.navItem}>
                    <NavLink to="/features" className={({ isActive, isPending }) =>
                        isPending ? `${styles.navLink}` : isActive ? `${styles.activeNavLink}` : `${styles.navLink}`} href="#">
                        <LuTableProperties />
                        <span>Features</span>
                    </NavLink>
                </li>
                <li className={styles.navItem}>
                    <NavLink to="/pricing" className={({ isActive, isPending }) =>
                        isPending ? `${styles.navLink}` : isActive ? `${styles.activeNavLink}` : `${styles.navLink}`} href="#">
                        <HiMiniCurrencyDollar />
                        <span>
                            Pricing
                        </span>
                    </NavLink>
                </li>
                <li className={styles.navItem}>
                    <NavLink to="/Products" className={({ isActive, isPending }) =>
                        isPending ? `${styles.navLink}` : isActive ? `${styles.activeNavLink}` : `${styles.navLink}`} href="#">
                        <FaProductHunt />
                        <span>
                            Products
                        </span>
                    </NavLink>
                </li>
                
            </ul>
        </div>
    </>)
}

export default CustomSideBar;