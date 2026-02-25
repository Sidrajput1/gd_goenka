import { ChevronDown, GraduationCap, Mail, Menu, Phone, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { href, Link } from "react-router-dom";
import gdlogo from "../assets/gdlogo.jpg";
import gdlogo2 from "../assets/gdlogo2.jpg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    {
      name: "About",
      href: "#about",
      dropdown: [
        { name: "Our Story", href: "/about-us" },
        { name: "Mission & Vision", href: "/about-us/#mission" },
        { name: "Principal message", href: "/principal" },
      ],
    },
    {
      name: "Academics",
      href: "#academics",
      dropdown: [
        { name: "Programs", href: "/programs" },
        { name: "Curriculum", href: "/curriculum" },
        { name: "Faculty", href: "/faculty" },
        { name: "Results", href: "/results" },
        { name: "Parents Testimonial", href: "/parents-testimonial" },
      ],
    },
    {
      name: "Facilities",
      href: "#facilities",
      dropdown: [
        { name: "Smart Class", href: "/smart-class" },
        { name: "Labs", href: "/labs" },
        { name: "Library", href: "/library" },
        { name: "Sports activity", href: "/sports" },
        { name: "Art Room", href: "/art-room" },
        { name: "Aerobic & Music Room", href: "/music&aerobic" },
        {
          name: "Swimming Pool & Open Gym",
          href: "/swimming-pool-and-open-gym",
        },
      ],
    },
    { name: "Events", href: "/events" },
    {
      name: "Mandatory Public Disclosure",
      href: "/mandatory-public-disclosure",
    },
    { name: "Gallery", href: "/school-gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 font-primary ${
        scrolled
          ? "bg-white/95 fixed top-0 backdrop-blur-md shadow-lg"
          : "bg-[#040e138e]"
      }`}
    >
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-0">
            <div className="bg-gradient-to-r  p-2 rounded-lg">
              {/* <GraduationCap className="h-6 w-6 text-white" /> */}
              <a href="https://www.gdgoenkabettiah.com/">
              <img
                src={gdlogo2}
                alt="Gd logo"
                className="w-16 brightness-150 h-auto object-cover hover:scale-110 transition-all duration-300 ease-in-out"
              />
              </a>
            </div>
            <span
              className={`text-xl font-bold ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              GD Goenaka Public School Bettiah
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  to={item.href}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600"
                      : "text-white hover:text-blue-200"
                  }`}
                >
                  <span>{item.name}</span>
                  {item.dropdown && <ChevronDown className="h-4 w-4" />}
                </Link>

                {item.dropdown && (
                  <div className="absolute top-full left-0 mt-4 w-48 text-justify  bg-rose-500/90 rounded-none shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                    <div className="py-2">
                      {item.dropdown.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          to={dropItem.href}
                          className="block px-4 py-2  text-sm  font-bold text-gray-50 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {/* {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )} */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item, index) => (
              <div key={item.name} className="border-b">
                
                {item.dropdown ? (
                  <button
                    className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 flex justify-between items-center"
                    onClick={() =>
                      setOpenDropdown(openDropdown === index ? null : index)
                    }
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transform transition ${
                        openDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    {item.name}
                  </Link>
                )}

                {item.dropdown && openDropdown === index && (
                  <div className="pl-6 py-1 bg-gray-50 rounded-md space-y-1">
                    {item.dropdown.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        to={dropItem.href}
                        className="block text-sm text-gray-700 hover:text-blue-600"
                        onClick={() => setIsOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
