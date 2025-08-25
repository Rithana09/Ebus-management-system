import React, { useState } from "react";
import { Helmet } from "react-helmet";

const cities = {
  Delhi: { lat: 28.6139, lon: 77.209 },
  Mumbai: { lat: 19.076, lon: 72.8777 },
  Bangalore: { lat: 12.9716, lon: 77.5946 },
  Chennai: { lat: 13.0827, lon: 80.2707 },
  Kolkata: { lat: 22.5726, lon: 88.3639 },
  Pune: { lat: 18.5204, lon: 73.8567 },
  Hyderabad: { lat: 17.385, lon: 78.4867 },
  Ahmedabad: { lat: 23.0225, lon: 72.5714 },
  Jaipur: { lat: 26.9124, lon: 75.7873 },
  Lucknow: { lat: 26.8467, lon: 80.9462 },
};

// Haversine formula
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

const SearchBusLocation = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [distance, setDistance] = useState(null);
  const [busDistance, setBusDistance] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock bus location (e.g., assume bus is in Hyderabad now)
  const busLocation = { lat: 17.385, lon: 78.4867 };

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);

    const sourceCoords = cities[source];
    const destCoords = cities[destination];

    if (!sourceCoords || !destCoords) {
      setDistance(null);
      setBusDistance(null);
      return;
    }

    // Normal distance (source → destination)
    const km = getDistanceKm(
      sourceCoords.lat,
      sourceCoords.lon,
      destCoords.lat,
      destCoords.lon
    );
    setDistance(km);

    // Distance from bus current location → user boarding point
    const busKm = getDistanceKm(
      busLocation.lat,
      busLocation.lon,
      sourceCoords.lat,
      sourceCoords.lon
    );
    setBusDistance(busKm);
  };

  const cityOptions = Object.keys(cities).map((city) => (
    <option key={city} value={city}>
      {city}
    </option>
  ));

  return (
    <div>
      <Helmet>
        <title>TravelNest | Search Bus Location</title>
        <meta name="description" content="Learn about TravelNest's Location Prediction System." />
      </Helmet>

      <div className="relative min-h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('bus6.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative w-full max-w-lg p-6 bg-white rounded-lg shadow-md z-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Calculate Distance
          </h2>

          <form onSubmit={handleSearch} className="space-y-4">
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Source (Boarding)</option>
              {cityOptions}
            </select>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Destination</option>
              {cityOptions}
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition cursor-pointer"
            >
              Calculate
            </button>
          </form>

          {hasSearched && distance !== null && (
            <div className="mt-6 text-center text-lg font-semibold text-gray-800 space-y-2">
              <p>Distance between <b>{source}</b> and <b>{destination}</b>: {distance} km</p>
              <p className="text-green-600">
                🚍 Bus is currently {busDistance} km away from your boarding point ({source})
              </p>
            </div>
          )}

          {hasSearched && distance === null && (
            <p className="text-red-500 text-center mt-4">
              Could not find coordinates for selected cities.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBusLocation;
