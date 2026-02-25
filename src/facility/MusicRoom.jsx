import React from 'react'
import Intro from '../components/Intro'
import Sidebar from '../components/Sidebar'

function MusicRoom() {
    const musicImages = [
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/499498575_681068328185313_3901247908128036078_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=zViUWkszpBMQ7kNvwFAhOHP&_nc_oc=AdlYZZiXtxZg5yufn2UAK45LXAgLsOvZKylNjCC78hRvAB4VeWR6fdkagp2c9vIOoUST1824oxNfbwmQZoKmlXj-&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=NXjzneb12I9Xmuz-nNXcWw&oh=00_AfM5KwRS0AZ5GJz3l8omgdLVo7hUzUCzSVWDf9BDFSzAcg&oe=685F0D29',
        'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/499723282_679516291673850_8880642311769948959_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=uYMKNONTm6MQ7kNvwHPS-ra&_nc_oc=AdklIFLjzoP8zX2DlRT6sGrzeSM7StJhrnmcGoqj6K0HwQTVfo1ccmkvQ69tX38ICPocgcLJqfFWtkjjSI0qaBbb&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=Avm-HuWhgiKytMHpP_jN3A&oh=00_AfNYdtGxKWRIkDro2Hz9n7CyRdRyR0IvVX5scfaKEGGBtw&oe=685F099C',
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499733321_679516141673865_875447112025168060_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=d-QHK9P9D2oQ7kNvwE27U4Y&_nc_oc=AdlaB1oEP-CPpEa7tgOXcgwmt9afRBWhdRl7omzdoRqwsZWNZbNihcz3D4Gxkv3fHOoLtjMeGDOHZnMyv4n5cKn1&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=ptFQPl1RESoXCE_Qo1orTw&oh=00_AfPucqocPZnkmebSt5lLhngQNywzRFGA2WsqVtAGj9dOyQ&oe=685F009F',
        'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/499593956_679516098340536_6637879200852711124_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=kU1J9ybIDGIQ7kNvwEN-Ler&_nc_oc=Adk7JTwqf_uYW0eAY-rapV6zG-W9vyYKM0jUTwWePAPdAaLgEY7cm8yK78eTV4B4eCf1jC8ib6iTx7-3ijQgGyMp&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=mx2vuZ8TxKe7DMOxKVo1sA&oh=00_AfMiOZj1XvWBGUOQdTQPHlWjHusajcJpOEosyqsKf546xA&oe=685F2900',
    ]
  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Aerobic & Music' imageUrl='https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/495151999_682472264711586_2804567191705272460_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=E6Bpiizg6v4Q7kNvwEYH4nk&_nc_oc=AdnuA06yfZX4EvEmgSmS3zQ2NDGhTC4Ql41kiUjY5VbmewKvRb2JcPWQKNocnLwbhWYFaoCtjvR9TSbx8iCrFMmg&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=dH6I0iVcsz3iyBqA4rI73Q&oh=00_AfM4eDZ_9b8rPPnzeMxz95I9TIIcvdLLoup4aXCuLvVNiA&oe=68605B9D'/>
          <div className='max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4'>
        <Sidebar/>
         <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/499498575_681068328185313_3901247908128036078_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=zViUWkszpBMQ7kNvwFAhOHP&_nc_oc=AdlYZZiXtxZg5yufn2UAK45LXAgLsOvZKylNjCC78hRvAB4VeWR6fdkagp2c9vIOoUST1824oxNfbwmQZoKmlXj-&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=NXjzneb12I9Xmuz-nNXcWw&oh=00_AfM5KwRS0AZ5GJz3l8omgdLVo7hUzUCzSVWDf9BDFSzAcg&oe=685F0D29"
                alt="Music Room"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center mt-[-20px]">
              {/* <h1 className="text-4xl font-extrabold text-purple-600 mb-4 leading-tight">
                Aerobic & Music Room
              </h1> */}
              <p className="text-lg text-gray-600 tracking-normal leading-relaxed text-justify mb-6">
               Aerobic and Music Room is a dedicated space in our school that provides students with an opportunity to engage in physical fitness and musical activities. This room is designed to promote a healthy lifestyle through aerobic exercises while also fostering a love for music and the arts. Equipped with state-of-the-art sound systems, musical instruments, and exercise equipment, the Aerobic and Music Room serves as a versatile space for students to explore their interests in both fitness and music.
               The room is used for various activities, including aerobic dance classes, music lessons, and group performances. Our trained instructors guide students in developing their physical fitness through fun and engaging aerobic routines, while also encouraging them to express themselves creatively through music. The Aerobic and Music Room is a vibrant and dynamic space that promotes a holistic approach to education, combining physical health with artistic expression.
            </p>
              <br />
             
             
            </div>
          </div>
           <div className=" mt-10 flex flex-wrap justify-between gap-3 mb-4">
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm rounded-full shadow-md">
                    Music
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm rounded-full shadow-md">
                    Aerobic
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm rounded-full shadow-md">
                    Fitness & Dance
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-400 text-white text-sm rounded-full shadow-md">
                    Musical Instruments
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm rounded-full shadow-md">
                    Group Performances
                </span>
                 
              </div>
        </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-16">
  <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
    <span className="bg-gradient-to-r from-rose-600 to-teal-500 text-transparent bg-clip-text">
      School Memories
    </span>
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {musicImages.map((src, index) => (
      <div
        key={index}
        className="group relative overflow-hidden rounded-xl shadow-2xl border border-white/10 backdrop-blur-md hover:shadow-3xl transition-all duration-500"
      >
        <img
          src={src}
          alt={`Gallery ${index + 1}`}
          className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-700 ease-in-out"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
          <span className="text-white text-lg font-semibold backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full shadow-md">
            View Image
          </span>
        </div>
      </div>
    ))}
  </div>
</div>



    </section>
  )
}

export default MusicRoom