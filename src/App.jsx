import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/auth/login/Login.jsx";
import Signup from "./components/auth/signup/Signup.jsx";
import Dashboard from "./components/dashboard/Dashboard.jsx";
import AdminDashboard from "./components/adminDashboard/AdminDashboard.jsx";
import AdminLogin from "./components/adminAuth/adminlogin/AdminLogin.jsx";
import AdminSignup from "./components/adminAuth/adminsignup/AdminSignup.jsx";
// Import Signup if you need it later
// import Signup from "./components/auth/adminsignup/Signup.jsx";

function App() {
    return (
        // 2. Ensure everything is wrapped in the Router from react-router-dom
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/adminDashboard" element={<AdminDashboard />} />
                <Route path="/adminlogin" element={<AdminLogin />} />
                <Route path="/adminsignup" element={<AdminSignup />} />
            </Routes>
        </Router>
    );
}

export default App;