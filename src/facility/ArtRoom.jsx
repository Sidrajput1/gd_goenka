import React from 'react'
import Intro from '../components/Intro'
import Sidebar from '../components/Sidebar'


function ArtRoom() {
    const artImages = [
        'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/481122949_612593945032752_247919111384485824_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=0HOB0f-ht-YQ7kNvwFUezwf&_nc_oc=AdmVQ8AHRkOtRzp_beNqVV2gpSebNEt-sGcOFhcaFpK1jd9iHcwIOhSfrp4_3IphjV9Rky3HsBabB7ZZ320ehma6&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=6YoSciBGaDAo3THl3cD3Ig&oh=00_AfPPvlTiDA60znjfwA5BizoBQ_XK_h15YyDgYOQp1msNhA&oe=685ED625',
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/480909176_612594001699413_848960776983377621_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=E4trl_H3JcUQ7kNvwEuciPq&_nc_oc=AdlkkP8lJFfcbTX9E-Nf96gsmd_sdLHYFVasfi_iCYZdvLxceX5ysBS4YddImswPCDDF6oFNwaHpUjkpGYgMTqPC&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=dXXPaGcl8yNEar4nJ3KFDg&oh=00_AfPN7kDoLMGzUf16yUe6NyxsI5bk2XIaaFuj2hEWIoIQmw&oe=685EF07C',
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/480714500_612594138366066_4162425459639875461_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=cNVwdf6LteMQ7kNvwGO5PAt&_nc_oc=AdnYPeHhyTVz1F81wxDkbl1LuwEVaviIW8GslIiS5gn8PwPrppLQQoV7Y2o5yDtpcA_GDaTCChk_r98hkGBb2ylE&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=9p45g7vAN32LfCwmnk75eg&oh=00_AfN2fZcnBqk0HH92qKs6aQPeP8wTCYPyvAt3oiD0FyVyJQ&oe=685EF998',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/482021605_612593931699420_3427237076446940923_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=3_f9ig7jJkEQ7kNvwEkX_OX&_nc_oc=Admgx6UGtZbI43mcFdCcRLHtRM5OZsrZYyKHwE1MjZ5e_Mx2WvXIHQ_TZ706Cb_3WEMukpyvwLYMQ1rjv6s5fcmF&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=SYHaTY5fEM6S1iC538cptg&oh=00_AfMlHQkzAU6KohWG5n98g_IMs_F_DcZwL85MxPwuhCkF9A&oe=685ED178',
        ''
    ]
  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Art Room' imageUrl='https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/481264885_612594145032732_5051854081861558972_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=QuhOvdmEW2oQ7kNvwEtiflQ&_nc_oc=AdnyslJixKcCf1yLS-J1YZnCTmo6vjproXznWooTsOtsWr3ErZ5SYhYzunIOvTb3aKk2zyBcsqZV5DA80wG1L7AC&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=GJQ5e0qMiEfYcEGr8l-neQ&oh=00_AfPNdsY4yOYoUkYLe41HlQfqyy3Cw2dfjrWglWe6s3WEbQ&oe=685EED46'/>
        <div className='max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4'>
        <Sidebar/>
         <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/480814130_612594231699390_6971506408382046453_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=P5S4TzMv2JwQ7kNvwEK5uiH&_nc_oc=AdkcAkEtgmSit80ImNx9Fgm5iOImk7VDcKfiU6ZDaZCABNYQ98IBd5jSauS1jB7Jc5SgZZ8VdcGe0-UWDltLd1mZ&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=BsjHIT4qMnTS44RT1Eh4jg&oh=00_AfM7dTbCFdSxUzilyapAKIxVz24W-3ZhablIbIX9KTgf1w&oe=685ECBF1"
                alt="Art Room"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center mt-[-20px]">
              <h1 className="text-4xl font-extrabold text-purple-600 mb-4 leading-tight">
               Art Room
              </h1>
              <p className="text-lg text-gray-600 tracking-normal leading-relaxed text-justify mb-6">
                Our school is equipped with a dedicated Art Room that provides students with a creative space to explore their artistic talents. The Art Room is designed to inspire creativity and self-expression, offering a wide range of materials and resources for students to work with. From painting and drawing to sculpture and mixed media, our Art Room encourages students to experiment with different art forms and techniques.
                The room is equipped with easels, art supplies, and a variety of tools to help students bring their artistic visions to life. Our experienced art teachers guide students in developing their skills and techniques, fostering a love for the arts and encouraging them to express themselves through their creations.
                We believe that art education is essential for the holistic development of our students, as it nurtures their creativity, critical thinking, and problem-solving skills. The Art Room serves as a sanctuary for students to unwind, explore their imagination, and create meaningful works of art that reflect their unique perspectives and experiences.
            </p>
              <br />
             
             
            </div>
          </div>
           <div className=" mt-10 flex flex-wrap justify-between gap-3 mb-4">
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Art Room
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Creative Space
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Artistic Exploration
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-400 text-white text-sm rounded-full shadow-md">
                    Painting & Drawing
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Sculpture & Mixed Media
                </span>
                 
              </div>
        </div>
        </div>
          <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Photo Gallery</h2> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {artImages.map((src, index) => (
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

export default ArtRoom