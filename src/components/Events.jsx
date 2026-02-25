import React from 'react'
import YtVideos from './YtVideos'

function Events() {
  return (
    <section className='py-20 bg-gradient-to-br from-gray-50 to-blue-50'>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            School <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 font-cursiv to-teal-600">Events</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get an inside look at life at Gd Goenka through our collection of videos
          </p>
        </div>
         <YtVideos/>
        </div>

       

    </section>
  )
}

export default Events