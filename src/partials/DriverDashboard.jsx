import React from "react";
import BusInfo from "../partials/BusInfo";
import BusType from "../partials/BusType";
import BusContact from "../partials/BusContact";
import { Helmet } from "react-helmet";
import { useAuth } from "../AuthContext";
import { Navigate } from "react-router-dom";

const DriverDashboard = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/driver-login" replace />;
  }

  return (
    <div>
      <Helmet>
        <title>TravelNest | Driver Dashboard</title>
        <meta name="description" content="Learn about TravelNest's Location Prediction System." />
      </Helmet>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Driver Dashboard</h1>
        <p className="mb-4 text-gray-600">
          Welcome! Manage your bus info below.
        </p>
        <div className="space-y-8">
          <BusInfo />
          <BusType />
          <BusContact />
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
