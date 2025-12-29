import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Start from "./pages/start/start";
import Home from "./pages/Home/Home";
import Addmovie from "./pages/Addmovie/Addmovie";

export default function App() {
  const location = useLocation(); // Get current route

  return (
    <>
      {/* Show Navbar on all routes except "/" */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/home" element={<Home />} />
        <Route path="/add" element={<Addmovie />} />
      </Routes>
    </>
  );
}
