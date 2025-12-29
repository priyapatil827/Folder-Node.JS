import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="navbar-logo">🎬 Movie App</h2>

            <div className="navbar-links">
                <Link to="/home">Home</Link>
                <Link to="/add">Add Movie</Link>
            </div>
        </nav>
    );
}
