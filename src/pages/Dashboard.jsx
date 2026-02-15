import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <>
            <Navbar />
            <div style={{ padding: "40px" }}>
                <h1>Dashboard</h1>
                <p>Start building your AI-powered resume.</p>
                <Link to="/builder">
                    <button style={btn}>Create Resume</button>
                </Link>
            </div>
        </>
    );
}

const btn = {
    marginTop: "20px",
    padding: "12px 20px",
    background: "#4f46e5",
    color: "#fff",
};