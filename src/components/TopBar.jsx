import React, { useEffect, useState } from "react";
import {
  FaBell,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function TopBar() {
  const [loggedIn, setIsLoggedIn] = useState(null);
  const navigate = useNavigate();

  const checkLoginStatus = () => {
    const loggedIn = sessionStorage.getItem("loggedIn");
    setIsLoggedIn(loggedIn === "true");
  };

  useEffect(() => {
    checkLoginStatus();
  }, []);
  return (
    <div className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
        {/* Left Side: Contact Info */}
        <div className="flex flex-wrap items-center md:space-x-4 space-x-20">
          <span className="flex items-center space-x-1">
            <FaPhoneAlt className="text-teal-400" />
            <span>+91 9162664444</span>
          </span>
          <span className="hidden sm:inline-block">|</span>
          <span className="flex items-center space-x-1">
            <FaEnvelope className="text-teal-400" />
            <span>info@gdgoenkabettiah.com</span>
          </span>
          <span className="hidden sm:inline-block">|</span>
          <span className="flex items-center space-x-1">
            <FaEnvelope className="text-teal-400" />
            <span>principal@gdgoenkabettiah.com </span>
          </span>
          <span className="hidden sm:inline-block">|</span>
          <span className="flex items-center space-x-1">
            <FaEnvelope className="text-teal-400" />
            <span>director@gdgoenkabettiah.com  </span>
          </span>

          <span className="hidden sm:inline-block">|</span>
          <span className="md:flex items-center hidden space-x-1">
            <FaMapMarkerAlt className="text-teal-400" />
            <span> West Champaran, Bihar</span>
          </span>
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex space-x-2 mr-4 items-center text-white">
          <a
            href="https://www.facebook.com/profile.php?id=100088464554549&sk=photos"
            target="_blank"
            className="hover:text-teal-400 text-white transition"
          >
            <FaFacebook />
          </a>
          <a href="https://www.youtube.com/@GDGoenkaPublicSchoolBettiah" target="_blank" className="hover:text-teal-400 text-orange-600 transition">
            <FaYoutube />
          </a>
          <a href="https://www.instagram.com/gdgoenkapublicschoolbettiah/" target="_blank" className="hover:text-teal-400 text-pink-600 transition">
            <FaInstagram />
          </a>
          <a href=" https://in.linkedin.com/school/g-d-goenka-public-school---india/" target="_blank" className="hover:text-teal-400 text-blue-200 transition">
            <FaLinkedin />
          </a>
          <a href="/notices" className="hover:text-yellow-400 transition-all animate-bounce text-md" >
            <FaBell/>
          </a>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-red-500 px-4 font-bold rounded-lg py-0 cursor-pointer hover:bg-red-800 hover:shadow-lg"
            >
              Login
            </button>

            {loggedIn && (
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-green-600 px-4 font-bold rounded-lg py-0 cursor-pointer hover:bg-green-800 hover:shadow-lg"
              >
                Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
