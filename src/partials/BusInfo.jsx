import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useDriverAuth } from "../useDriverAuth";
import { FaBus, FaRoute, FaChair } from "react-icons/fa";

const BusInfo = () => {
  const { driver } = useDriverAuth();
  const [busNumber, setBusNumber] = useState("");
  const [route, setRoute] = useState("");
  const [totalSeats, setTotalSeats] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!driver) {
      setError("You must be logged in as a driver to post.");
      return;
    }

    try {
      await addDoc(collection(db, "drivers", driver.id, "busInfo"), {
        busNumber,
        route,
        totalSeats: Number(totalSeats),
        createdAt: new Date(),
      });
      setSuccess("Bus info posted successfully!");
      setBusNumber("");
      setRoute("");
      setTotalSeats("");
    } catch (err) {
      console.error(err);
      setError("Failed to post bus info.");
    }
  };

  return (
    <div className="bg-gradient-to-r from-white to-gray-50 p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-5 text-blue-600 flex items-center">
        <FaBus className="mr-2" /> Post Bus Information
      </h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      {success && <p className="text-green-500 mb-3">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center space-x-2">
          <FaBus className="text-gray-400" />
          <input
            type="text"
            placeholder="Bus Number"
            value={busNumber}
            onChange={(e) => setBusNumber(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex items-center space-x-2">
          <FaRoute className="text-gray-400" />
          <input
            type="text"
            placeholder="Route (CityA - CityB)"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex items-center space-x-2">
          <FaChair className="text-gray-400" />
          <input
            type="number"
            placeholder="Total Seats"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Post Bus Info
        </button>
      </form>
    </div>
  );
};

export default BusInfo;
