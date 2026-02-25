import axios from 'axios';
import { ArrowLeft, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Intro from './Intro';
import gdbuilding from '../assets/gdbuilding.webp';

function GetTest() {
     const [testimonial, setTestimonial] = useState([]);
  const [loading, setLoading] = useState(true);

   const getMonials = async () => {
    try {
      const res = await axios.get(
        "https://gdgoenkabettiah.com/gdapi/get_monials.php"
      );
      setTestimonial(res.data.photos);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getMonials();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader">Loading</div>
      </div>
    );
  }

  return (
     <div className="bg-slate-50 min-h-screen pt-8 pb-20">
        <Intro facility="Testimonial" imageUrl={gdbuilding}/>
      <div className="max-w-5xl mx-auto px-4">
        <Link
          to="/"
          className="inline-flex items-center text-blue-700 hover:text-blue-900 font-semibold mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Link>

        {/* Page Intro */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
            What Parents Say
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear from our community of parents about their experiences and the
            difference our school has made in their child's growth and success.
          </p>
        </header>

        {/* Testimonial Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {testimonial.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col h-full transform transition hover:-translate-y-2">
                <div className="flex items-center mb-4">
                  <img
                    src={`https://gdgoenkabettiah.com/gdapi/${item.image_url.replace('./', '')}`}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-full border-2 border-blue-500 mr-4"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500">{item.details}</p>
                  </div>
                </div>
              <p className="text-gray-700 flex-grow px-4 italic border-l-4 border-blue-200 pl-4">
                  “{item.name}”
                </p>
                <div className="mt-6 flex justify-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
              </div>
             
            </SwiperSlide>
          ))}
            
        </Swiper>
        
      </div>
    </div>
  )
}

export default GetTest