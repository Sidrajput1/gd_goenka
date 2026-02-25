import React from 'react'
import Intro from '../components/Intro'
import principal from '../assets/principal.jpg';
import principalsign from '../assets/principalsign.jpg';
import gdbuilding from "../assets/gdbuilding.webp";

function ChairPerson() {
  return (
    <section className='py-8 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Principal' imageUrl={gdbuilding}/>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-1 gap-10 items-center py-10">
        {/* Image Section */}
        <div className="overflow-hidden rounded-xl shadow-none">
          <img
            src= {principalsign} // replace with actual image
            alt="pricipal"
            className="object-contain w-full h-[450px] grayscale hover:grayscale-0 transition duration-700 ease-in-out"
          />
        </div>

        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Message from the <span className="bg-gradient-to-r from-teal-500 to-blue-600 text-transparent bg-clip-text">Principal</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            At Goenka Public School, our vision is rooted in nurturing not just scholars, but empathetic human beings who shape tomorrow with responsibility and wisdom.
          </p>
          <p className="text-gray-600 text-base mb-6">
            It has been our honor to craft a space where learning is joyful, curiosity is encouraged, and every child is valued. We believe in progress with purpose—empowering students with both academic excellence and moral character.
          </p>
          <p className="text-gray-600 italic">
            “Education is not preparation for life; education is life itself.” — and at Goenka, that life begins today.
          </p>

          <div className="mt-6">
            <p className="text-sm text-gray-500 font-semibold"></p>
            <p className="text-sm text-gray-400">Principal, G.D.Goenla Public School Bettiah</p>
            <p className='text-sm text-red-800'>principal@gdgoenkabettiah.com </p>
          </div>
        </div>
      </div>

    </section>
  )
}

export default ChairPerson