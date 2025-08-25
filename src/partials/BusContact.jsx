import React, { useState, useEffect } from "react";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useDriverAuth } from "../useDriverAuth";
import { MdPhone, MdEmail, MdLocationOn } from "react-icons/md";

const BusContact = () => {
  const { driver } = useDriverAuth();
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContact = async () => {
      if (!driver) return;
      try {
        const docRef = doc(db, "drivers", driver.id, "busContact", "info");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPhone(data.phone || "");
          setEmail(data.email || "");
          setAddress(data.address || "");
        }
      } catch (err) {
        console.error("Error fetching contact:", err);
      }
    };

    fetchContact();
  }, [driver]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!driver) {
      setError("You must be logged in as a driver to post.");
      return;
    }

    try {
      await setDoc(doc(db, "drivers", driver.id, "busContact", "info"), {
        phone,
        email,
        address,
        updatedAt: new Date(),
      });
      setSuccess("Contact details saved successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to save contact details.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <MdPhone className="text-blue-600" /> Contact Details
      </h2>

      {error && <p className="text-red-500 mb-3">{error}</p>}
      {success && <p className="text-green-600 mb-3">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center border rounded-lg px-3 py-2">
          <MdPhone className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full outline-none"
            required
          />
        </div>

        <div className="flex items-center border rounded-lg px-3 py-2">
          <MdEmail className="text-gray-500 mr-2" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full outline-none"
            required
          />
        </div>

        <div className="flex items-center border rounded-lg px-3 py-2">
          <MdLocationOn className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Save Contact
        </button>
      </form>
    </div>
  );
};

export default BusContact;
