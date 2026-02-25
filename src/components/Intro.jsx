import React from 'react'

function Intro({facility,imageUrl}) {
  return (
     <div className="relative overflow-hidden mb-16 mt-0 h-[350px] md:h-[250px]">
  {/* Background Image Layer */}
  <div
    className="absolute inset-0 bg-cover blur-xs bg-center z-0"
   style={{ backgroundImage: `url(${imageUrl})`, objectFit: 'fill' }}
  />

  {/* Diagonal Overlay */}
  <div className="absolute inset-0 skew-y-1 opacity-50  bg-zinc-800/50 z-10 mix-blend-multiply"></div>

  {/* Content Container */}
  <div className="relative z-20 flex items-center justify-start h-full px-8 md:px-16">
    <div className="max-w-3xl">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6 leading-tight text-left">
        School{" "}
        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-400 font-primary">
          {facility}
          <span className="absolute left-0  -bottom-2 w-full h-1 bg-gradient-to-r from-yellow-400 to-teal-600 animate-underline"></span>
        </span>
      </h2>
      {/* <p className="text-lg text-white/90 text-left max-w-md">
        Explore our dynamic {facility.toLowerCase()} environment designed to inspire, engage, and elevate student life.
      </p> */}
    </div>
  </div>
</div>

  )
}

export default Intro