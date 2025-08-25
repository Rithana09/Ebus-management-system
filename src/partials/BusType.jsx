import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useDriverAuth } from "../useDriverAuth";
import { FaCouch, FaInfoCircle } from "react-icons/fa";

const BusType = () => {
  const { driver } = useDriverAuth();
  const [typeName, setTypeName] = useState("");
  const [acType, setAcType] = useState("AC");
  const [seatingType, setSeatingType] = useState("Seater");
  const [amenities, setAmenities] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!driver) {
      setError("You must be logged in as a driver to post.");
      return;
    }

    try {
      await addDoc(collection(db, "drivers", driver.id, "busType"), {
        typeName,
        acType,
        seatingType,
        amenities: amenities.split(",").map((a) => a.trim()),
        createdAt: new Date(),
      });
      setSuccess("Bus type posted successfully!");
      setTypeName("");
      setAmenities("");
    } catch (err) {
      console.error(err);
      setError("Failed to post bus type.");
    }
  };

  return (
    <div className="bg-gradient-to-r from-white to-gray-50 p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-5 text-blue-600 flex items-center">
        <FaCouch className="mr-2" /> Post Bus Type
      </h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      {success && <p className="text-green-500 mb-3">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center space-x-2">
          <FaInfoCircle className="text-gray-400" />
          <input
            type="text"
            placeholder="Bus Type Name"
            value={typeName}
            onChange={(e) => setTypeName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />
        </div>

        <select
          value={acType}
          onChange={(e) => setAcType(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        >
          <option value="AC">AC</option>
          <option value="Non-AC">Non-AC</option>
        </select>

        <select
          value={seatingType}
          onChange={(e) => setSeatingType(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        >
          <option value="Seater">Seater</option>
          <option value="Sleeper">Sleeper</option>
        </select>

        <input
          type="text"
          placeholder="Amenities (comma separated)"
          value={amenities}
          onChange={(e) => setAmenities(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Post Bus Type
        </button>
      </form>
    </div>
  );
};

export default BusType;
