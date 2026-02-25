import axios from "axios";
import {
  Bell,
  Calendar,
  Calendar1,
  ChevronRight,
  Clock,
  Clock1,
  MapPin,
  Users,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function NoticesEvents() {
  const [activeTab, setActiveTab] = useState("notices");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  
  const events = [
    {
      id: 1,
      title: "Annual Science Fair",
      description:
        "Students will showcase their innovative science projects and experiments.",
      date: "2024-03-20",
      time: "9:00 AM - 4:00 PM",
      location: "Main Auditorium",
      category: "academic",
      attendees: 250,
      image:
        "https://images.pexels.com/photos/8471883/pexels-photo-8471883.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
    {
      id: 2,
      title: "Spring Musical Performance",
      description:
        'Our talented students present "The Sound of Music" - a spectacular musical performance.',
      date: "2024-03-25",
      time: "7:00 PM - 9:30 PM",
      location: "School Theater",
      category: "arts",
      attendees: 180,
      image:
        "https://images.pexels.com/photos/7942675/pexels-photo-7942675.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
    {
      id: 3,
      title: "Inter-School Basketball Championship",
      description:
        "Our basketball team competes in the regional championship finals.",
      date: "2024-03-30",
      time: "3:00 PM - 6:00 PM",
      location: "Sports Complex",
      category: "sports",
      attendees: 320,
      image:
        "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
    {
      id: 4,
      title: "Community Service Day",
      description:
        "Students and faculty participate in community service activities around the city.",
      date: "2024-04-05",
      time: "8:00 AM - 3:00 PM",
      location: "Various Locations",
      category: "community",
      attendees: 150,
      image:
        "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
    {
      id: 5,
      title: "Career Guidance Workshop",
      description:
        "Professional career counselors will guide students about future career paths.",
      date: "2024-04-12",
      time: "10:00 AM - 2:00 PM",
      location: "Conference Hall",
      category: "academic",
      attendees: 200,
      image:
        "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
    {
      id: 6,
      title: "Art Exhibition Opening",
      description:
        "Showcasing exceptional artwork created by our talented art students.",
      date: "2024-04-18",
      time: "5:00 PM - 8:00 PM",
      location: "Art Gallery",
      category: "arts",
      attendees: 120,
      image:
        "https://images.pexels.com/photos/1568607/pexels-photo-1568607.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    },
  ];

  const categories = [
    { id: "all", name: "All Categories", color: "rose" },
    { id: "academic", name: "Academic", color: "blue" },
    { id: "sports", name: "Sports", color: "green" },
    { id: "arts", name: "Arts & Culture", color: "purple" },
    { id: "community", name: "Community", color: "orange" },
    { id: "health", name: "Health", color: "red" },
    { id: "facility", name: "Facilities", color: "teal" },
    { id: "holiday", name: "Holidays", color: "pink" },
  ];

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await axios.get(
          "https://gdgoenkabettiah.com/gdapi/get_notices.php"
        );
        if (res.data.success === true) {
          setNotices(res.data.data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching notices:", err);
      }
    };
    fetchNotices();
  }, []);

  const filteredNotices =
    selectedCategory === "all"
      ? notices
      : notices.filter((n) => n.category === selectedCategory);

  const sortedNotice = filteredNotices.slice().sort((a,b) => {
    return new Date(b.notice_date).getTime() - new Date(a.notice_date).getTime();
  } )
  //console.log(sortedNotice);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getCategoryColor = (category) => {
    const cat = categories.find((c) => c.id === category);
    return cat ? cat.color : "gray";
  };

  // if (loading) {
  //   return <div>Loading...</div>;
  // }

  // if (!notices || notices.length === 0) {
  //   return <div>No Notice found</div>;
  // }

  return (
    <section
      id="notices-events"
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Latest{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Updates
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with our latest announcements, notices, and upcoming
            events
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab("notices")}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "notices"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                <Bell className="h-5 w-5" />
                <span>Notices</span>
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "events"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                <Calendar className="h-5 w-5" />
                <span>Events</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? `bg-${category.color}-600 text-white shadow-lg scale-105`
                  : `bg-white text-${category.color}-600 border border-${category.color}-200 hover:bg-${category.color}-50`
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {!notices || notices.length === 0 ? (
              <div className="text-center text-gray-500 py-20 text-lg">
                No Notice found.
              </div>
            ) : (
              <div className="space-y-6">
                {sortedNotice.map((notice) => (
                  <div
                    key={notice.id}
                    className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                                notice.priority
                              )}`}
                            >
                              {notice.priority.charAt(0).toUpperCase() +
                                notice.priority.slice(1)}{" "}
                              Priority
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium bg-${getCategoryColor(
                                notice.category
                              )}-100 text-${getCategoryColor(
                                notice.category
                              )}-800`}
                            >
                              {
                                categories.find((c) => c.id === notice.category)
                                  ?.name
                              }
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {notice.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {notice.details}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-900 pt-4 border-t border-gray-100">
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>
                            {new Date(notice.notice_date).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </span>
                        </span>
                        {/* <span>By {notice.author}</span> */}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredEvents.map((event) => (
                  <div key={event.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group">
                    <div className="relative">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${getCategoryColor(event.category)}-600 text-white`}>
                          {categories.find(c => c.id === event.category)?.name}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-300"></div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {event.description}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar1 className="h-4 w-4 text-blue-600" />
                          <span>{new Date(event.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock1 className="h-4 w-4 text-green-600" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="h-4 w-4 text-red-600" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Users className="h-4 w-4 text-purple-600" />
                          <span>{event.attendees} expected attendees</span>
                        </div>
                      </div>
                      
                      <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105">
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div> */}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-8 space-y-6">
              {/* Quick Stats */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-4">
                  {" "}
                  Quick Stats & Navigation
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Active Notices</span>
                    <span className="font-bold">{notices.length}</span>
                  </div>
                  <div
                    onClick={() => navigate("/about-us")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>About us</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/faculty")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Faculty</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/curriculum")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Curriculum</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/evenets")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Events</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/results")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Results</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/chair-person")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Chair person</span>
                    <span className="font-thin">Know more</span>
                  </div>
                  <div
                    onClick={() => navigate("/gallery")}
                    className="flex justify-between cursor-pointer"
                  >
                    <span>Gallery</span>
                    <span className="font-thin">Know more</span>
                  </div>
                </div>
              </div>

              {/* Upcoming Highlights */}
              {/* <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Upcoming Highlights
                </h3>
                <div className="space-y-4">
                  {events.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 text-sm">
                          {event.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div> */}

              {/* Contact Info */}
              <div className="bg-gradient-to-br from-teal-600 to-blue-600 rounded-2xl shadow-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-4">Need Help?</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Contact our administration office for any questions about
                  notices or events.
                </p>
                <button
                  onClick={() => navigate("/contact")}
                  className="w-full bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg font-semibold hover:bg-white/30 transition-all duration-300"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NoticesEvents;
