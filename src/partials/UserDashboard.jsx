import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function UserDashboard() {
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate();

  const handleTravelClick = () => {
    navigate("/search");
  };

  useEffect(() => {
    const fetchData = async () => {
      const result = [];
      const driversSnap = await getDocs(collection(db, "drivers"));

      for (const driverDoc of driversSnap.docs) {
        const driverId = driverDoc.id;

        const infoSnap = await getDocs(collection(db, "drivers", driverId, "busInfo"));
        for (const info of infoSnap.docs) {
          const busData = info.data();

          const typeSnap = await getDocs(collection(db, "drivers", driverId, "busType"));
          const typeData = typeSnap.docs[0]?.data() || {};

          const contactDoc = await getDoc(doc(db, "drivers", driverId, "busContact", "info"));
          const contactData = contactDoc.exists() ? contactDoc.data() : {};

          result.push({
            id: info.id,
            ...busData,
            ...typeData,
            ...contactData,
          });
        }
      }
      setBuses(result);
    };

    fetchData();
  }, []);

  return ( <div>
              <Helmet>
                  <title>TravelNest | User Dashboard</title>
                  <meta name="description" content="Learn about TravelNest's Location Prediction System." />
                </Helmet>
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('bus11.jpg')" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold mb-10 text-white text-center">
          Available Buses
        </h2>

        {buses.length === 0 ? (
          <p className="text-center text-lg text-gray-300">
            No buses posted yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {buses.map((bus) => (
              <div
                key={bus.id}
                className="bg-white/10 backdrop-blur-md border border-white/30 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
              >
                <p className="text-white text-lg font-bold mb-2">
                  {bus.busNumber} — <span className="text-blue-300">{bus.typeName}</span>
                </p>
                <div className="space-y-1 text-gray-200">
                  <p><span className="font-semibold text-white">Route:</span> {bus.route}</p>
                  <p><span className="font-semibold text-white">Seats:</span> {bus.totalSeats}</p>
                  <p><span className="font-semibold text-white">AC/Seating:</span> {bus.acType}, {bus.seatingType}</p>
                  <p><span className="font-semibold text-white">Amenities:</span> {bus.amenities?.join(", ")}</p>
                  <p><span className="font-semibold text-white">Phone:</span> {bus.phone}</p>
                  <p><span className="font-semibold text-white">Email:</span> {bus.email}</p>
                  <p><span className="font-semibold text-white">Address:</span> {bus.address}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-start mt-10">
          <button
            type="button"
            onClick={handleTravelClick}
            className="bg-blue-600 text-white py-3 px-10 rounded-xl hover:bg-blue-700 transition shadow-md font-semibold cursor-pointer"
          >
            Travel
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
