import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Facebook, Twitter, Instagram, Mail, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <div>
      <Helmet>
        <title>TravelNest | Home</title>
        <meta name="description" content="Learn about TravelNest's Location Prediction System." />
      </Helmet>
      <section
        className="relative min-h-[600px] flex items-center"
        style={{
          backgroundImage: `url('/bus9.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
          {/* Left Text Content */}
          <div className="md:w-1/2 text-center md:text-left text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Real-Time Bus Location & Management System
            </h1>
            <p className="mb-6">
              Track buses, manage trips, and provide live updates to passengers.
              Make travel smoother and more reliable with our intelligent system.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Link
                to="/search"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition cursor-pointer"
              >
                Get Started
              </Link>
              <Link
                to="/about"
                className="border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg hover:bg-white/20 transition cursor-pointer inline-block text-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 border-t border-yellow-500 py-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
          {/* Company Info */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-yellow-400">TravelNest</h3>
            <p className="text-gray-400">Making public transport smarter and easier for everyone.</p>
            <div className="flex items-center space-x-2 text-gray-400">
              <Mail size={16} />
              <span>contact@travelnest.com</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <MapPin size={16} />
              <span>123 Main Street, New Delhi, India</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
              <Twitter size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">
              <Instagram size={24} />
            </a>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 mt-4">
          &copy; {new Date().getFullYear()} TravelNest. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default HeroSection;
