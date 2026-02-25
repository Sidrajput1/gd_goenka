import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  GraduationCap,
  Heart,
  Star,
  Target,
  Trophy,
  Users,
  Users2,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import gdbuilding from "../assets/gdbuilding.webp";
import gdschool from "../assets/gdschool.jpg";
import gdall from "../assets/gdall.jpg";
import gdstudent from "../assets/gdstudent.jpg";
import summer from "../assets/summer.jpg";
import yog from "../assets/yog.jpg";
import study from "../assets/study.jpg";
import modern from "../assets/modern.jpg";
import group from "../assets/group.jpg";
import field from "../assets/field.jpg";
import newevents from "../assets/newevents.jpg";
import a_boy from "../assets/a_boy.jpg";
import a_girl from "../assets/a_girl.jpg";
import chath from "../assets/chath.jpg";
import eventsatgd from "../assets/eventsatgd.jpg";
import grpgirls from "../assets/grpgirls.jpg";
import "./hero.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    image: gdschool,
    title: "Excellence in Education",
    subtitle: "Shaping Tomorrow's Leaders Today",
    description:
      "Join our community of learners where innovation meets tradition, creating an environment for academic excellence and personal growth.",
  },
  
  {
    image: a_boy,
    title: "",
    subtitle: "",
    description: "",
  },
  {
    image: newevents,
    title: "Modern Learning Facilities",
    subtitle: "",
    description:
      "Experience learning in our world-class facilities equipped with the latest technology and resources for comprehensive education.",
  },
  {
    image: chath,
    title: "",
    subtitle: "",
    description: "",
  },
  {
    image: eventsatgd,
    title: "",
    subtitle: "",
    description: "",
  },
   {
    image: grpgirls,
  },

  {
    image: field,
  },

 
  {
    image: a_girl,
    title: "Dedicated Faculty",
    subtitle: "",
    description:
      "Our passionate educators are committed to nurturing each student's potential and fostering a love for lifelong learning.",
  },
  {
    image: yog,
    title: "",
    subtitle: "",
    description: "",
  },
  
  {
    image: study,
    title: "",
    subtitle: "",
    description: "",
  },
  {
    image: summer,
  },
];
function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    // <section id="home" className="relative h-screen overflow-hidden">
    //   <div ref={parallaxRef} className="absolute inset-0">
    //     <Swiper
    //       modules={[Navigation, Pagination, Autoplay, EffectFade]}
    //       effect="fade"
    //       navigation
    //       pagination={{ clickable: true }}
    //       autoplay={{ delay: 5000, disableOnInteraction: false }}
    //       loop
    //       className="h-full"
    //     >
    //       {slides.map((slide, index) => (
    //         <SwiperSlide key={index}>
    //           <div className="relative h-full">
    //             <div
    //               className="absolute  inset-0 bg-cover bg-center bg-no-repeat"
    //               style={{ backgroundImage: `url(${slide.image})` }}
    //             />
    //             {/* <div className="absolute inset-0 bg-blue-800 opacity-0" /> */}
    //             <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/30 z-10" />
    //             <div className="relative h-full flex items-center justify-center z-20">
    //               <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl shadow-xl px-8 py-12 max-w-full   w-full mx-4 text-center text-white">
    //                 <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up drop-shadow-sm">
    //                   {slide.title}
    //                 </h1>
    //                 <p className="text-lg md:text-xl mb-8 text-gray-200 animate-fade-in-up animation-delay-600">
    //                   {slide.description}
    //                 </p>
    //                 <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-900">
    //                   <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
    //                     <span>Explore Programs</span>
    //                     <ArrowRight className="h-5 w-5" />
    //                   </button>
    //                   <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
    //                     Schedule Visit
    //                   </button>
    //                 </div>
    //               </div>
    //             </div>

    //             {/* <div className="relative h-full flex items-center justify-center z-20">

    //               <div className="text-center text-indigo-50 max-w-4xl mx-auto px-4">
    //                 <h1 className="text-5xl font-primary md:text-7xl font-bold mb-6 drop-shadow-lg animate-fade-in-up">
    //                   {slide.title}
    //                 </h1>

    //                 <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
    //                   {slide.description}
    //                 </p>
    //                 <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-900">
    //                   <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
    //                     <span>Explore Programs</span>
    //                     <ArrowRight className="h-5 w-5" />
    //                   </button>
    //                   <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
    //                     Schedule Visit
    //                   </button>
    //                 </div>
    //               </div>
    //             </div> */}
    //           </div>
    //         </SwiperSlide>
    //       ))}
    //     </Swiper>
    //   </div>

    //   {/* Quick Stats */}
    //   <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent p-8">
    //     <div className="max-w-6xl mx-auto">
    //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
    //         <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //           <Users2 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
    //           <div className="text-3xl font-bold text-gray-800"></div>
    //           <div className="text-gray-600">Students</div>
    //         </div>
    //         <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //           <BookOpen className="h-8 w-8 text-teal-600 mx-auto mb-2" />
    //           <div className="text-3xl font-bold text-gray-800"></div>
    //           <div className="text-gray-600">Programs</div>
    //         </div>
    //         <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //           <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
    //           <div className="text-3xl font-bold text-gray-800"></div>
    //           <div className="text-gray-600">Awards</div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    //      <section id="home" className="relative h-screen overflow-hidden">
    //       {/* Background and Parallax */}
    //       <div ref={parallaxRef} className="absolute inset-0 z-0">
    //         <Swiper
    //           modules={[Navigation, Pagination, Autoplay, EffectFade]}
    //           effect="fade"
    //           navigation
    //           pagination={{ clickable: true }}
    //           autoplay={{ delay: 6000, disableOnInteraction: false }}
    //           loop
    //           className="h-full"
    //         >
    //           {slides.map((slide, index) => (
    //             <SwiperSlide key={index}>
    //               <div className="relative h-full w-full">
    //                 {/* Background Image */}
    //                 <div
    //                   className="absolute inset-0 bg-cover bg-center"
    //                   style={{ backgroundImage: `url(${slide.image})` }}
    //                 />
    //                 {/* Gradient Overlay */}
    //                 {/* <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/40 z-50" /> */}
    //                 {/* Soft Education-Themed Overlay */}
    // <div className="absolute inset-0 bg-gradient-to-br from-[#e0f2fe]/80 via-white/60 to-[#f0f9ff]/80 z-10 mix-blend-lighten pointer-events-none" />

    //               </div>
    //             </SwiperSlide>
    //           ))}
    //         </Swiper>
    //       </div>

    //       {/* Hero Content */}
    //       <div className="relative z-20 h-full flex items-center justify-center px-6">
    //         <div className="bg-transparent backdrop-blur-xs border border-white/20 rounded-3xl shadow-2xl px-10 py-12 max-w-6xl  w-full text-center text-white animate-fade-in-up">
    //           <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
    //             {slides[0].title}
    //           </h1>
    //           <p className="text-lg md:text-xl mb-8 text-gray-200 drop-shadow-sm">
    //             {slides[0].description}
    //           </p>
    //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
    //             <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
    //               <span>Explore Programs</span>
    //               <ArrowRight className="h-5 w-5" />
    //             </button>
    //             <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
    //               Schedule Visit
    //             </button>
    //           </div>
    //         </div>
    //       </div>

    //       {/* Quick Stats Section */}
    //       <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent p-8 z-30">
    //         <div className="max-w-6xl mx-auto">
    //           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
    //             <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //               <Users2 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
    //               <div className="text-3xl font-bold text-gray-800">1,200+</div>
    //               <div className="text-gray-600">Students</div>
    //             </div>
    //             <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //               <BookOpen className="h-8 w-8 text-teal-600 mx-auto mb-2" />
    //               <div className="text-3xl font-bold text-gray-800">50+</div>
    //               <div className="text-gray-600">Programs</div>
    //             </div>
    //             <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
    //               <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
    //               <div className="text-3xl font-bold text-gray-800">25+</div>
    //               <div className="text-gray-600">Awards</div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </section>
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Parallax Background */}
      <div ref={parallaxRef} className="absolute inset-0 z-0">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          className="md:h-full h-[60vh] w-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative h-full w-full">
                {/* Background Image */}
                <div
                  className="absolute inset-0 md:bg-cover bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                {/* Soft Overlay */}
                <div className="relative inset-0 bg-gradient-to-br from-[#A294F9]/60 via-[#81BFDA]/60 opacity-0  to-[#f0f9ff]/80 z-10 mix-blend-lighten pointer-events-none" />
                {/* Text Content Positioned Right */}
                <div className="absolute inset-0 top-2  flex items-center justify-center px-24 z-20">
                  <div className="md:max-w-3xl max-w-full   text-center ">
                    <h1 className="text-3xl md:text-6xl md:block hidden font-bold mb-4   text-white bg-clip-text text-transparent opacity-100 swiper-slide-active:animate-fade-in-right">
                      {slide.title}
                    </h1>
                    <p className="text-md md:block hidden md:text-xl mb-6 text-gray-50 bg-orange-800 rounded-xl opacity-100 swiper-slide-active:animate-fade-in-right animation-delay-200">
                      {slide.description}
                    </p>
                    {/* <div className="flex flex-col sm:flex-row gap-4 justify-end opacity-80 swiper-slide-active:animate-fade-in-up animation-delay-400">
                      <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white px-8 py-4 rounded-lg font-bold transition-transform duration-300 transform hover:scale-105 flex items-center space-x-2">
                        <span>Explore Programs</span>
                        <ArrowRight className="h-5 w-5" />
                      </button>
                      <button className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-teal-500 hover:to-green-500 text-white px-8 py-4 rounded-lg font-bold transition-transform duration-300 transform hover:scale-105">
                        Schedule Visit
                      </button>
                    </div> */}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Quick Stats */}
      <div className="text-center fade-in-element absolute mt-0 md:mt-16 bottom-0 left-0 right-0 p-8 z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              icon: Heart,
              title: "Compassion",
              description: "Caring for our community and the world around us",
            },
            {
              icon: Star,
              title: "Excellence",
              description:
                "Striving for the highest standards in everything we do",
            },
            {
              icon: Target,
              title: "Integrity",
              description: "Acting with honesty, respect, and moral principles",
            },
            {
              icon: Eye,
              title: "Innovation",
              description:
                "Embracing creativity and forward-thinking approaches",
            },
          ].map((value, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gradient-to-r from-red-600 to-rose-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="h-10 w-10 text-white animate-pulse" />
              </div>
              <h4 className="text-xl font-bold text-rose-600 mb-2">
                {value.title}
              </h4>
              <p className="text-black text-sm font-bold">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* <div className="absolute bottom-0 left-0 right-0 p-8 z-30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-lg p-6 shadow transition transform hover:shadow-2xl hover:scale-105 duration-300">
            <div className="text-3xl font-bold">500+</div>
            <div className="mt-2">Students</div>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-pink-500 text-white rounded-lg p-6 shadow transition transform hover:shadow-2xl hover:scale-105 duration-300">
            <div className="text-3xl font-bold">20+</div>
            <div className="mt-2">Programs</div>
          </div>
          <div className="bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-lg p-6 shadow transition transform hover:shadow-2xl hover:scale-105 duration-300">
            <div className="text-3xl font-bold">25+</div>
            <div className="mt-2">Awards</div>
          </div>
        </div>
      </div> */}
      {/* Animation Keyframes (Tailwind config or global CSS) */}
      {/*
      @keyframes fade-in-right {
        0% { opacity: 0; transform: translateX(50px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      @keyframes fade-in-up {
        0% { opacity: 0; transform: translateY(20px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      */}
    </section>
  );
}

export default Hero;
