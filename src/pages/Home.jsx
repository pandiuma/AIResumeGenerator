import "../styles/home.css";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="home">
            <div className="home-text">
                <h1>AI Resume Generator</h1>
                <p>Create professional resumes in minutes.</p>
                <Link to="/signup" className="home-btn">
                    Get Started
                </Link>
            </div>
            <img src="/images/hero.jpg" className="hero" alt="Resume" />
        </div>
    );
}