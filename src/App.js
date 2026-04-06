import React, { useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Survivor from "./pages/Survivor";
import Counsellor from "./pages/Counsellor";
import LegalAdvisor from "./pages/LegalAdvisor";

// ✅ ADD THIS
import Register from "./components/Register";

// Auth Context
export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function App() {
  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <div className="app-wrapper">
          <Navbar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />

              {/* ✅ ADD REGISTER ROUTE */}
              <Route path="/register" element={<Register />} />

              <Route 
                path="/admin" 
                element={user?.role === "admin" ? <Admin /> : <Navigate to="/login" />} 
              />

              <Route 
                path="/survivor" 
                element={user?.role === "survivor" ? <Survivor /> : <Navigate to="/login" />} 
              />

              <Route 
                path="/counsellor" 
                element={user?.role === "counsellor" ? <Counsellor /> : <Navigate to="/login" />} 
              />

              <Route 
                path="/legal" 
                element={user?.role === "legal" ? <LegalAdvisor /> : <Navigate to="/login" />} 
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;