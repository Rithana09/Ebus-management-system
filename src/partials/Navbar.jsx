import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  
  // State to track driver authentication
  const [driver, setDriver] = useState(null);

  // Check if driver is logged in (from localStorage)
  useEffect(() => {
    const checkDriverAuth = () => {
      const storedDriver = localStorage.getItem("driver");
      if (storedDriver) {
        setDriver(JSON.parse(storedDriver));
      } else {
        setDriver(null);
      }
    };

    // Check initially
    checkDriverAuth();

    // Set up interval to check for changes
    const interval = setInterval(checkDriverAuth, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    try {
      if (currentUser) {
        await logout();
        navigate("/user-login");
      } else if (driver) {
        // Driver logout - clear localStorage
        localStorage.removeItem("driver");
        setDriver(null);
        navigate("/driver-login");
      }
    } catch (err) {
      console.error("Failed to logout:", err);
    }
  };

  // Get display name based on who is logged in
  const getDisplayName = () => {
    if (currentUser) return currentUser.displayName || "User";
    if (driver) return driver.name || "Driver";
    return "";
  };

  // Get avatar letter based on who is logged in
  const getAvatarLetter = () => {
    if (currentUser) return currentUser.displayName ? currentUser.displayName.charAt(0) : "U";
    if (driver) return driver.name ? driver.name.charAt(0) : "D";
    return "";
  };

  // Check if any user is logged in
  const isLoggedIn = currentUser || driver;

  const navLinkClasses = (path) =>
    `font-medium transition px-3 py-2 rounded-md ${
      location.pathname === path
        ? "text-white bg-blue-600"
        : "text-white hover:text-yellow-600 hover:bg-opacity-20"
    }`;

  return (
    <nav className="w-full bg-gradient-to-r from-gray-900 to-cyan-700 shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative z-50">
        {/* Logo */}
        <div className="flex items-center space-x-2 text-2xl font-bold text-yellow-400 hover:text-blue-900 transition cursor-pointer">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/busicon.png" alt="Logo" className="w-8 h-8 object-contain" />
            <span>TravelNest</span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-4">
          {!isLoggedIn ? (
            <>
              <Link to="/driver-login" className={navLinkClasses("/driver-login")}>
                Driver/Travels
              </Link>
              <Link to="/user-login" className={navLinkClasses("/user-login")}>
                Users
              </Link>
            </>
          ) : (
            <div className="flex items-center space-x-4">
              {/* User/Driver Info */}
              <div className="flex items-center space-x-2 bg-opacity-20 px-4 py-2 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold uppercase">
                  {getAvatarLetter()}
                </div>
                <span className="text-sky-900 font-medium">
                  {getDisplayName()}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-medium cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-white hover:text-gray-200 transition z-50"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[400px] opacity-100 py-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-3 px-6">
          {!isLoggedIn ? (
            <>
              <Link
                to="/driver-login"
                className="text-white hover:text-gray-200 font-medium px-3 py-2 rounded-md transition"
                onClick={() => setIsOpen(false)}
              >
                Driver/Travels
              </Link>
              <Link
                to="/user-login"
                className="text-white hover:text-gray-200 font-medium px-3 py-2 rounded-md transition"
                onClick={() => setIsOpen(false)}
              >
                Users
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold uppercase">
                  {getAvatarLetter()}
                </div>
                <span className="text-blue-900 font-medium">
                  {getDisplayName()}
                </span>
              </div>
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-medium cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;