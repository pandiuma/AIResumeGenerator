import "../styles/auth.css";
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();
        login(email);
        navigate("/dashboard");
    };

    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={submitHandler}>
                <h2>Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button>Login</button>
            </form>
        </div>
    );
}