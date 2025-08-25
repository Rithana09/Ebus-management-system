import React, { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const DriverLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    let formErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) formErrors.email = "Email is required";
    else if (!emailRegex.test(email)) formErrors.email = "Invalid email format";
    if (!password) formErrors.password = "Password is required";
    else if (password.length < 6)
      formErrors.password = "Password must be at least 6 characters";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const user = userCred.user;

      // Fetch driver profile
      const driverDoc = await getDoc(doc(db, "drivers", user.uid));
      if (driverDoc.exists()) {
        const driverData = { id: user.uid, ...driverDoc.data() };

        // ✅ Save driver to localStorage
        localStorage.setItem("driver", JSON.stringify(driverData));

        navigate("/driver-dashboard");
      } else {
        // Log out unauthorized users
        await signOut(auth);
        setErrors({ firebase: "No driver profile found!" });
      }
    } catch (err) {
      console.error("Error logging in:", err);
      setErrors({ firebase: "Invalid email or password." });
    }
  };

  return (
    <div>
      <Helmet>
        <title>TravelNest | Driver Login</title>
        <meta
          name="description"
          content="Learn about TravelNest's Location Prediction System."
        />
      </Helmet>

      <div className="relative min-h-screen flex justify-end items-center px-10">
        <img
          src="bus10.jpg"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative w-full max-w-md bg-white/30 p-8 rounded-xl shadow-lg backdrop-blur-lg border border-white/30">
          <h2 className="text-2xl text-blue-900 font-bold mb-6 text-center">Driver/Travel Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            {errors.firebase && <p className="text-red-500 text-sm text-center mt-2">{errors.firebase}</p>}
            <button
              type="submit"
              className="w-1/2 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <Link to="/driver-reg" className="text-blue-600 underline cursor-pointer">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DriverLogin;
