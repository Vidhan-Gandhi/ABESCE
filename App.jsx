import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function App() {
  return (
    <div className="container mt-5">
      <nav className="mb-4 d-flex justify-content-between">
        <h3>My App</h3>
        <div>
          <Link className="btn btn-primary me-2" to="/login">Login</Link>
          <Link className="btn btn-success" to="/register">Register</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
