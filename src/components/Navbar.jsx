import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav style={styles.nav}>
            <h2>AI Resume</h2>
            <div>
                {user ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/builder">Builder</Link>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        padding: "15px 40px",
        background: "#4f46e5",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
};