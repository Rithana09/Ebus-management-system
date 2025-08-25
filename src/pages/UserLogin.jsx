import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Helmet } from "react-helmet";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/user-dashboard");
    } catch (err) {
      setError("❌ Failed to log in. Please check your credentials.");
    }
  };

  return (
    <div>
      <Helmet>
        <title>TravelNest | User Login</title>
        <meta name="description" content="Learn about TravelNest's Location Prediction System." />
      </Helmet>
      <div className="relative min-h-screen flex justify-end items-center px-10">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('bus8.jpg')" }}
        ></div>

        {/* Optional Overlay */}
        <div className="absolute inset-0"></div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
         className="fixed left-0 top-1/2 transform -translate-y-1/2 w-full max-w-md bg-white/70 p-8 rounded-xl shadow-lg backdrop-blur-lg border border-white/30">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            User Login
          </h2>

          {/* Error Box */}
          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm border border-red-300">
              {error}
            </div>
          )}

          {/* Email */}
          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password with Eye Toggle */}
          <label className="block mb-2 font-medium text-gray-700">Password</label>
          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>

          {/* Login Button */}
          <button className="w-1/2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mb-4 cursor-pointer">
            Login
          </button>

          <p className="text-center text-gray-700">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline cursor-pointer">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
