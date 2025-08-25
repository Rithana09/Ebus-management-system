import React from "react";
import { Facebook, Twitter, Instagram, Mail, MapPin } from "lucide-react";
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <div>
    <Helmet>
        <title>TravelNest | About</title>
        <meta name="description" content="Learn about TravelNest's Location Prediction System." />
      </Helmet>
    <div className="min-h-screen flex flex-col text-gray-100 bg-gray-900 font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4 tracking-wide">
          TravelNest Location Prediction System
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Real-time bus tracking and accurate arrival predictions to make public transport smarter, faster, and more reliable.
        </p>
        <a
          href="/register"
          className="mt-8 inline-block bg-yellow-500 text-gray-900 font-semibold py-3 px-8 rounded-xl hover:bg-yellow-400 transition shadow-lg"
        >
          Register Now
        </a>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-gray-800">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2 className="text-4xl font-bold text-yellow-400 text-center mb-8">
            How It Works
          </h2>
          <div className="grid md:grid-cols-2 gap-10 text-gray-200">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Real-Time Tracking</h3>
              <p>
                Buses report their locations via GPS in real-time. Our system calculates expected arrival times for each stop so you always know where your bus is.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Smart Predictions</h3>
              <p>
                Traffic conditions and historical patterns are factored into predictions, providing highly accurate estimated arrival times.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">User-Friendly App</h3>
              <p>
                View bus locations, predicted arrival times, and journey duration through our intuitive app interface.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Better Traffic Management</h3>
              <p>
                Operators can optimize routes and reduce congestion using predictive analytics from our system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto space-y-6 text-gray-200">
          <h2 className="text-4xl font-bold text-yellow-400 text-center mb-8">
            Benefits
          </h2>
          <ul className="grid md:grid-cols-2 gap-6 list-disc list-inside text-lg">
            <li>Reduces waiting time at bus stops</li>
            <li>Helps passengers plan journeys efficiently</li>
            <li>Increases passenger satisfaction and trust</li>
            <li>Supports better traffic and route management for operators</li>
          </ul>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gray-800 text-center">
        <h2 className="text-4xl font-bold text-yellow-400 mb-4">Get Started Today</h2>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          Experience smarter travel with real-time bus tracking at your fingertips.
        </p>
        <a
          href="/register"
          className="inline-block bg-yellow-500 text-gray-900 font-semibold py-3 px-8 rounded-xl hover:bg-yellow-400 transition shadow-lg"
        >
          Register Now
        </a>
      </section>

      {/* Footer */}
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
    </div>
  );
};

export default About;
