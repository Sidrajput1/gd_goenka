import React from 'react'
import Intro from '../components/Intro'
import { ArrowRight } from 'lucide-react'
import Gallery from '../components/Gallery'
import Sidebar from '../components/Sidebar'
import sports1 from '../assets/sports1.jpg'

function Sports() {
  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Sports' imageUrl={sports1}/>
       <div className="max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {/* Sidebar */}
       <Sidebar/>

        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src={sports1}
                alt="Sports Facility"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-extrabold text-gray-800 mb-4 leading-tight">
                Sports Facility
              </h1>
              <p className="text-lg text-gray-600 mb-6">
               Playgrounds are the heart and soul of any campus since they are the walls of a healthy society. Our school has rich networks of courts and playfields. Our Sports Facility offers modern amenities for training, competitions, and recreational activities. Enjoy state-of-the-art equipment and open spaces designed to foster athletic excellence and community participation.
              </p>
              <br />
             
              {/* <button className="mt-2 w-fit bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 transition-transform transform hover:scale-105">
                <span>Explore More</span>
                <ArrowRight className="w-4 h-4" />
              </button> */}
            </div>
          </div>
           <div className=" mt-10 flex flex-wrap justify-between gap-3 mb-4">
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  Fitness
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  Competition
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  Outdoor
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  BasketBall
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  Table tennis
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm rounded-full shadow-md">
                  Volley Ball
                </span>
              </div>
        </div>
      </div>
      <Gallery/>
    </section>
  )
}

export default Sports