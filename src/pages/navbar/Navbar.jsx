import styles from "./Navbar.module.css"
import { NavLink } from "react-router";
import userContext from "../../userContext";
import { useContext } from "react";

function Navbar(){
    const {accessToken} = useContext(userContext);
    return (
        <div className={styles.container}>
            <NavLink className={styles.link} to="/"><h1 className={styles.title}>StairsAndAura</h1>/</NavLink>
            {!accessToken &&
                <nav className={styles.nav}>
                    <NavLink className={[styles.link, styles.bLink].join(' ')} to="/signup">Signup</NavLink>
                    <NavLink className={[styles.link, styles.bLink].join(' ')} to="/login">Login</NavLink>
                </nav>
            }
        </div>
    )
}

export default Navbar;