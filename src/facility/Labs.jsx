import React from 'react'
import Intro from '../components/Intro'
import Sidebar from '../components/Sidebar'

function Labs() {
    const labImages = [
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/481111314_616565691302244_8436914356534111128_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=liGpoJR2jYgQ7kNvwEvceMl&_nc_oc=Adk2cM78JYKlzACj0_qRLbropGgaaMGwN3nW6FXJwhDM6uNy65r842zAJyuuL9mRNg-81W-qulmjCbzi493Lp-5B&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=9DHkgy5Fbq7H8Je-6GP9qA&oh=00_AfPGcxzjZEZqYBWprJKJ2BOpqJvX_3NLOG8yfS4fxNPyCw&oe=685EAB7A',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/481209044_616565841302229_7017731802799366309_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=_5zVQQD9wvYQ7kNvwF-pJGU&_nc_oc=AdnYGcW6fHGunSN5t0bWwCnyJ2VAnoZ3NUVyEcuh5PTlxbjgAWHr8sxLrOh4Jxmxl2FyWfxg3BKANEnELf7FhWPi&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=XEbykVSQ1qotOaCdtysR4A&oh=00_AfNKQoVZM-OplaQwrbjWD2UxAKWyEmjmwGZOi_gPShVkmQ&oe=685ED6E1',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/481256025_616566007968879_4610914886161619500_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HT4DI2pIrf0Q7kNvwHeCHjf&_nc_oc=Adm6AgKwpb9kJ5aR2gwsP7UDKjElVq3M0p14T4Z99ynMdTaLwFm6dVOfvvuMpoKz1BMEI9q4997NcjPWgmNJvTST&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=L28wnAI-N5wJaZryspU84A&oh=00_AfP7Ak9Cp8_hIpnSUtydOGUYZKonsM5fKtydEuvjWQcRJg&oe=685ECA8C',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/481244929_616565944635552_3552109048985701143_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=GTw5Z3WBC3wQ7kNvwH3DdMV&_nc_oc=Adk9EZDCHIzu1KSlnmOFmimocEqtIIlLQbnEcy5L8Ra4qaalXOka_k763oA9FI1Sw7Lm9voly4ZAfs-d6ZnbB604&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=bCAO7xO5flYM9qg2XVFp5A&oh=00_AfPf3VIiwRwKOUvlAMfULogUsgS5fFLYQK9JKjN9B8K6NQ&oe=685ED77A',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/481164466_616565964635550_9155272384052628509_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Wxcl6si0NsgQ7kNvwHQJH_Z&_nc_oc=AdngNwIBxIuX0vId5XqDNIKrP-xsQQYNwcot0epGyidelzL6iOqV0IZ94B0PUg5jZvH2V9SxQWFTg3JSFrR6wMXW&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=ozo8QaXMSFJ3Ifv5VHN9Nw&oh=00_AfPvloqHChzgkIeHgxahqtGVutQ8mvzHEdhBXqGovQYL3A&oe=685ED131',
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/481145073_616566021302211_5006693265572006256_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=MvsDy-mtLaAQ7kNvwFn-HL3&_nc_oc=Adl6gYOBRLr-7rQCDV7-ONJKIqGl_xTtcSfalAlRHC0L1JY7yFfqJjgBqsAMy3SvNiMaWR2xYne3pMxx3VFXnmIt&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=tt3c2d0OlH-Y7S8KFFdxjw&oh=00_AfOyYxFD7ZdgKNpNFuKyaoi8kQCCBNlolIDwytuLyjEbSQ&oe=685ECD48'

    ]
  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Labs' imageUrl='https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/481258182_616565967968883_7759352478667689809_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=BhvoFPqGQRcQ7kNvwH1px65&_nc_oc=AdmWRJHqiauieuFmqN_-29LubgjnZl93akP4Bo-J-gQR5_mTmmQPbNfBEAIsr2QDRGaF_zWjbURpl7OMff4_rGAp&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=SDX957zMSaUdi1smoVcvKg&oh=00_AfMfMgal43UXD1iOOmILUtD0aXZrX9oPMCDU_w7BL4_1Tg&oe=685EB5E4'/>
         <div className="max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {/* Sidebar */}
        <Sidebar/>
        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/481111314_616565691302244_8436914356534111128_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=liGpoJR2jYgQ7kNvwEvceMl&_nc_oc=Adk2cM78JYKlzACj0_qRLbropGgaaMGwN3nW6FXJwhDM6uNy65r842zAJyuuL9mRNg-81W-qulmjCbzi493Lp-5B&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=9DHkgy5Fbq7H8Je-6GP9qA&oh=00_AfPGcxzjZEZqYBWprJKJ2BOpqJvX_3NLOG8yfS4fxNPyCw&oe=685EAB7A"
                alt="Sports Facility"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center mt-[-20px]">
              <h1 className="text-4xl font-extrabold text-red-600 mb-4 leading-tight">
                Labs 
              </h1>
              <p className="text-lg text-gray-600 tracking-normal leading-relaxed text-justify mb-6">
                Our school is equipped with state-of-the-art Laboratories and facilities that provide students with hands on experience in various subjects. From advance science Labs to modern computer facilities, we ensure that our students have access to the best resources for their academic and practical learning. Our Labs are designed to foster curiosity, innovation, and a deep understanding of the subjects they study. Each Lab is equipped with the latest technology and resources to support interactive learning and experimentation.
              </p>
              <br />
             
              {/* <button className="mt-2 w-fit bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 transition-transform transform hover:scale-105">
                <span>Explore More</span>
                <ArrowRight className="w-4 h-4" />
              </button> */}
            </div>
          </div>
           <div className=" mt-10 flex flex-wrap justify-between gap-3 mb-4">
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Computer Lab
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Chemistry Lab
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Biology Lab
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Slill Lab
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                   Robotics
                </span>
                 
              </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Photo Gallery</h2> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
          {labImages.map((src, index) => (
            <div key={index} className="group overflow-hidden rounded-none shadow-lg relative">
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover border transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">View Image</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Labs