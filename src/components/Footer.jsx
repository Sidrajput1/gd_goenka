import { ArrowUp, Clock, GraduationCap, Heart, Mail, MapPin, Phone } from 'lucide-react';
import {FaFacebook, FaInstagram, FaTwitter, FaYoutube} from 'react-icons/fa';
import React from 'react'
import gdlogo2 from '../assets/gdlogo2.jpg';

function Footer() {
    const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

   const quickLinks = [
    { name: 'About Us', href: '/about-us' },
    { name: 'Academics', href: '/' },
    { name: 'Admissions', href: '/' },
    { name: 'Facilities', href: '/home' },
    { name: 'Events', href: '/evnets' },
    { name: 'Contact', href: '/contact' }
  ];

  const academicLinks = [
    { name: 'Faculty', href: '/faculty' },
    { name: 'Curriculum', href: '/curriculum' },
    { name: 'Results', href: '/result' },
    { name: 'Programs', href: '/' },
    { name: 'Sports Activity', href: '/sports' },
    { name: '', href: '' }
  ];

  const resources = [
   
    { name: 'Academic Calendar', href: '/calendar' },
    { name: 'Library', href: '/library' },
     { name: 'Parent Portal', href: '' },
    { name: 'Student Handbook', href: '' },
    { name: 'Career Services', href: '' },
    { name: 'Alumni Network', href: '' }
  ];

  const socialLinks = [
    { icon: FaFacebook , href: 'https://www.facebook.com/profile.php?id=100088464554549&sk=photos', name: 'Facebook', color: 'hover:text-blue-500' },
    { icon: FaTwitter, href: '#', name: 'Twitter', color: 'hover:text-sky-400' },
    { icon: FaInstagram, href: '#', name: 'Instagram', color: 'hover:text-pink-500' },
    { icon:FaYoutube, href: 'https://www.youtube.com/@GDGoenkaPublicSchoolBettiah', name: 'YouTube', color: 'hover:text-red-500' }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* School Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className=" p-2 rounded-lg">
                  <img src={gdlogo2} alt="logo of school" className='w-16 h-auto' />
                </div>
                <div>
                  <h3 className="text-xl font-bold">G.D Goenka Public School </h3>
                  <p className="text-blue-200 text-sm">Excellence in Education</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Nurturing young minds and building bright futures through innovative education, 
                character development, and community engagement since 1990.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">
                    Lalgarh , Bettiah West Champaran,Bihar
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">+91 6206475809</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">info@gdgoenkabettiah.com</span>
                   <span className="text-gray-300 text-sm">principal@gdgoenkabettiah.com</span>
                 
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-orange-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">director@gdgoenkabettiah.com </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-blue-200">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academic Programs */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-purple-200">Academic Programs</h4>
              <ul className="space-y-3">
                {academicLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-teal-200">Resources</h4>
              <ul className="space-y-3">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <a
                      href={resource.href}
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block"
                    >
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="text-center md:text-left md:flex md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h4 className="text-xl font-bold mb-2">Stay Connected</h4>
                  <p className="text-gray-300">
                    Subscribe to our newsletter for the latest updates and announcements
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 md:ml-8">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  />
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <span className="text-gray-300">
                  © 2024 G.D. Goenka Public School Made with
                </span>
                <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                <span className="text-gray-300">for education.</span>
              </div>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`p-2 bg-white/10 rounded-lg text-gray-300 ${social.color} transition-all duration-300 transform hover:scale-110 hover:bg-white/20`}
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              {/* Back to Top */}
              <button
                onClick={scrollToTop}
                className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 group"
                aria-label="Back to top"
              >
                <ArrowUp className="h-5 w-5 group-hover:animate-bounce" />
              </button>
            </div>
            
            {/* Legal Links */}
            <div className="mt-4 pt-4 border-t border-gray-800 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-400">
                <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                <span className="hidden md:inline">•</span>
                <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
                <span className="hidden md:inline">•</span>
                <a href="#accessibility" className="hover:text-white transition-colors">Accessibility</a>
                <span className="hidden md:inline">•</span>
                <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer