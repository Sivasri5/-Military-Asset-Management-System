import React, { useState } from "react";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Assets from "./components/Assets";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = async (email, password) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        throw new Error("Invalid credentials");
      }
      setIsAuthenticated(true);
    } catch (err) {
      alert("Invalid credentials! Try admin@army.com / 123456");
    }
  };

  return (
    <div>
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div>
          <Navbar />
          <Assets />
        </div>
      )}
    </div>
  );
}

export default App;
