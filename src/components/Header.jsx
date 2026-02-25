import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  BookOpen,
  Users,
  MapPin,
  Phone,
  BookOpenIcon,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

function Header() {
  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Mandatory Public Disclosure", to: "/mandatory-public-disclosure" },
    { name: "Facilities", to: "/facilities" },
    { name: "Contact", to: "/contact" },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };
  return (
    //    <header
    //       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    //         isScrolled
    //           ? 'bg-white/95 backdrop-blur-md shadow-lg'
    //           : 'bg-transparent'
    //       }`}
    //     >
    //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-black">
    //         <div className="flex justify-between items-center py-4">
    //           {/* Logo */}
    //           <div className="flex items-center space-x-3">
    //             <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center">
    //               <BookOpen className="w-6 h-6 text-white" />
    //             </div>
    //             <div className="hidden sm:block">
    //               <h1 className={`text-xl font-bold transition-colors duration-300 ${
    //                 isScrolled ? 'text-gray-900' : 'text-white'
    //               }`}>
    //                 G.D. Goenka Public School
    //               </h1>
    //               <p className={`text-sm transition-colors duration-300 ${
    //                 isScrolled ? 'text-gray-600' : 'text-blue-100'
    //               }`}>
    //                 Excellence in Education
    //               </p>
    //             </div>
    //           </div>

    //           {/* Desktop Navigation */}
    //           <nav className="hidden md:flex items-center space-x-8">
    //             {['Home', 'About','Mandatory Public', 'Facilities', 'Contact'].map((item) => (
    //               <button
    //                 key={item}
    //                 onClick={() => scrollToSection(item.toLowerCase())}
    //                 className={`text-sm font-medium transition-colors duration-300 hover:text-yellow-500 ${
    //                   isScrolled ? 'text-gray-700' : 'text-white'
    //                 }`}
    //               >
    //                 {item}
    //               </button>
    //             ))}
    //           </nav>

    //           {/* Mobile Menu Button */}
    //           <button
    //             onClick={() => setIsMenuOpen(!isMenuOpen)}
    //             className={`md:hidden transition-colors duration-300 ${
    //               isScrolled ? 'text-gray-900' : 'text-white'
    //             }`}
    //           >
    //             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
    //           </button>
    //         </div>

    //         {/* Mobile Menu */}
    //         {isMenuOpen && (
    //           <div className="md:hidden bg-white/95 backdrop-blur-md rounded-lg shadow-lg mb-4 p-4">
    //             <nav className="flex flex-col space-y-4">
    //               {['Home', 'About', 'Facilities', 'Contact'].map((item) => (
    //                 <button
    //                   key={item}
    //                   onClick={() => scrollToSection(item.toLowerCase())}
    //                   className="text-gray-700 hover:text-blue-600 transition-colors duration-300 text-left"
    //                 >
    //                   {item}
    //                 </button>
    //               ))}
    //             </nav>
    //           </div>
    //         )}
    //       </div>
    //     </header>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center">
              <BookOpenIcon className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1
                className={`text-xl font-extrabold tracking-wide transition-colors duration-300 ${
                  isScrolled ? "text-gray-900" : "text-white"
                }`}
              >
                G.D. Goenka Public School
              </h1>
              <p
                className={`text-sm transition-colors duration-300 ${
                  isScrolled ? "text-gray-600" : "text-blue-100"
                }`}
              >
                Excellence in Education
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ name, to }) => (
              <Link
                key={to}
                to={to}
                className={`text-sm font-bold transition-colors duration-300 hover:text-yellow-500 ${
                  isScrolled ? "text-gray-700" : "text-white"
                } ${
                  location.pathname === to ? "underline underline-offset-4" : ""
                }`}
              >
                {name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? "text-gray-900" : "text-white"
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md rounded-lg shadow-lg mb-4 p-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map(({ name, to }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 text-left ${
                    location.pathname === to
                      ? "font-semibold text-blue-700"
                      : ""
                  }`}
                >
                  {name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
