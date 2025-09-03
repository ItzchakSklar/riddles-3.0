import { Link, Route, Routes } from "react-router-dom";
import Game from "./Game.tsx";
import Register from "./signup.tsx";
import Login from "./Login.tsx";
// import './Home.css';
export default function Home() {
  return (
    <>
    <header>
    <div id = "titel">RiddleQuest</div>
    <div id="links" >
    <Link className="home-link" to="/">Home</Link>
    <Link className="home-link" to="/login">Login</Link>
    <Link className="home-link" to="/signup">Sign Up</Link>
    <Link className="home-link" to="/game">Game</Link>
    </div>
    </header>
    <Routes>
        <Route path="/game" element={<Game />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
    </Routes>
    </>
  ) 
}