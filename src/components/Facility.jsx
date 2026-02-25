import {
  BookOpen,
  Car,
  Computer,
  Dumbbell,
  Heart,
  Microscope,
  Music,
  Palette,
  Shield,
  Utensils,
  Wifi,
  Zap,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { FaSchool } from "react-icons/fa";
import virtualtour from "../assets/virtualtour.mp4";

function Facility() {
  const sectionRef = useRef(null);
  const [showVideo,setShowVideo]= useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".fade-in-element");
    elements?.forEach((e1) => observer.observe(e1));

    return () => observer.disconnect();
  }, []);

  const facilities = [
    {
      icon: FaSchool,
      title: "Green Campus",
      description:
        "An eco-conscious campus designed with sustainable architecture, lush greenery for a cleaner future.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpBfgBFfKsRh6jkDBndmExFpnW_EJ6n3E6P5J6A8WYDZ6Zn0n_ZQE5y5uVBoUSOpklTzA&usqp=CAU",
      features: [
        "",
        "",
        "",
        "",
      ],
      color: "from-blue-600 to-blue-700",
    },
    {
      icon: Microscope,
      title: "Science Laboratories",
      description:
        "Fully equipped laboratories for Physics, Chemistry, Biology, and advanced research projects.",
      image:
        "https://images.pexels.com/photos/8471709/pexels-photo-8471709.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: [
        "Physics Lab",
        "Chemistry Lab",
        "Biology Lab",
        "Research Equipment",
      ],
      color: "from-emerald-600 to-emerald-700",
    },
    {
      icon: Computer,
      title: "Computer Labs",
      description:
        "Modern computer laboratories with latest technology for programming, design, and digital literacy.",
      image:
        "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: [
        "Latest Hardware",
        "Programming Software",
        "Design Tools",
        "24/7 Access",
      ],
      color: "from-purple-600 to-purple-700",
    },
    {
      icon: Dumbbell,
      title: "Sports Complex",
      description:
        "A comprehensive sports facility including gymnasium, swimming pool, and outdoor courts.",
      image:
        "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: [
        "Olympic Pool",
        "Basketball Court",
        "Fitness Center",
        "Athletic Track",
      ],
      color: "from-orange-600 to-orange-700",
    },
    {
      icon: Palette,
      title: "Art Studios",
      description:
        "Creative spaces for visual arts, sculpture, ceramics, and digital art creation.",
      image:
        "https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: [
        "Painting Studio",
        "Sculpture Workshop",
        "Digital Art Lab",
        "Exhibition Space",
      ],
      color: "from-pink-600 to-pink-700",
    },
    {
      icon: Music,
      title: "Music Center",
      description:
        "Professional-grade music facilities with recording studio and performance spaces.",
      image:
        "https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: [
        "Recording Studio",
        "Practice Rooms",
        "Concert Hall",
        "Instrument Library",
      ],
      color: "from-indigo-600 to-indigo-700",
    },
  ];

  const amenities = [
    {
      icon: Utensils,
      title: "Cafeteria",
      description: "Nutritious meals and snacks in a modern dining environment",
      color: "text-red-600",
    },
    {
      icon: Car,
      title: "Transportation",
      description: "Safe and reliable bus service covering the entire city",
      color: "text-blue-600",
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Campus-wide internet connectivity for all students",
      color: "text-green-600",
    },
    {
      icon: Shield,
      title: "Security",
      description: "24/7 security with CCTV monitoring and access control",
      color: "text-purple-600",
    },
    {
      icon: Heart,
      title: "Health Center",
      description: "On-campus medical facility with qualified healthcare staff",
      color: "text-pink-600",
    },
    {
      icon: Zap,
      title: "Smart Classrooms",
      description: "Interactive whiteboards and modern teaching technology",
      color: "text-yellow-600",
    },
  ];
  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden"
    >
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 fade-in-element">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            World-Class{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Facilities
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience learning in our state-of-the-art facilities designed to
            inspire creativity, innovation, and academic excellence
          </p>
        </div>

        {/* Main Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {facilities.map((facility, index) => (
            <div key={index} className="group fade-in-element">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20">
                <div className="relative overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div
                    className={`absolute top-4 left-4 bg-gradient-to-r ${facility.color} p-3 rounded-xl shadow-lg`}
                  >
                    <facility.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {facility.description}
                  </p>

                  <div className="space-y-2">
                    {facility.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-sm text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Amenities Section */}
        <div className="fade-in-element">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Additional Amenities
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Supporting facilities that enhance the overall learning and campus
              experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`${amenity.color} bg-white/10 p-3 rounded-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <amenity.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {amenity.title}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Virtual Tour CTA */}
        <div className="mt-20 text-center fade-in-element">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Take a Virtual Tour
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Experience our facilities firsthand with our interactive virtual
              tour. Explore every corner of our campus from the comfort of your
              home.
            </p>
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105">
                Start Virtual Tour
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                Schedule Visit
              </button>
            </div> */}
            <div className="text-center">
      {/* Button */}
      <button
        onClick={() => setShowVideo(true)}
        className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
      >
        Start Virtual Tour
      </button>

      {/* Modal overlay */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl overflow-hidden max-w-3xl w-full relative">
            {/* Close button */}
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-2 right-2 text-black bg-white/80 rounded-full px-2 py-1"
            >
              ✕
            </button>

            {/* Video */}
            <video
              src={virtualtour} // replace with your video path or URL
              controls
              autoPlay
              className="w-full h-auto"
            />
          </div>
        </div>
      )}
    </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Facility;
