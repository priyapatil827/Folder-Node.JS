import { Link } from "react-router-dom";
import "./Start.css";

export default function Start() {
  return (
    <div className="start-container">
      <h1>Welcome 🎉</h1>
      <p>Manage your movies easily</p>

      <Link to="/home" className="start-button">
        Get Started
      </Link>
    </div>
  );
}
