import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./partials/Navbar";
import HeroSection from "./partials/HeroSection";
import DriverLogin from "./pages/DriverLogin";
import DriverDashboard from "./partials/DriverDashboard";
import UserLogin from "./pages/UserLogin";
import RegisterForm from "./partials/RegisterForm";
import UserDashboard from "./partials/UserDashboard";
import SearchBusLocation from "./partials/SearchBusLocation";
import About from "./partials/About";
import { AuthProvider } from "./AuthContext";
import DriverRegister from "./partials/DriverRegister";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          <Route path="/driver-dashboard" element={<DriverDashboard />} />
          <Route path="/user-login" element={<UserLogin />} />
           <Route path="/user-dashboard" element={<UserDashboard />} />
           <Route path="/driver-reg" element={<DriverRegister />} />
           <Route path="/search" element={<SearchBusLocation />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
