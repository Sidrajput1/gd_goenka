import React from 'react'
import Intro from '../components/Intro'
import Sidebar from '../components/Sidebar'

function SmartClass() {
    const classImages = [
        'https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/481093539_614922411466572_6178112503798799897_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_ohc=BKNf5S2uOQ8Q7kNvwGXUhtN&_nc_oc=AdkP-d3Cu0FXvmzGJU1C9jyE8rto3JfvALiJr8FYeChTNxCr4KVOhV5bfM_vZap8Qv7ZY1AU1Yf1KgVjL8iHmGqb&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=BjrfKAGBLi9oPsPG2FlV2w&oh=00_AfP-0DZ7Nmetsv6g7CLLQHN1YKFrFEI0X0aTFCjiGbbUGA&oe=685EBE7A',
        'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/481043004_614921978133282_2545845876293173347_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_ohc=s-NQIKNZmqwQ7kNvwGPvtbL&_nc_oc=AdnGPV_kp1szFszJBUJba9TbQ5PKv-OnXP2YPMqUknA50ojt1uvGRf_2tldh16yAXT1ySUoCpASBwVSxCAzm50Fg&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=wZKBhR1tIckJ8bg9QACfgA&oh=00_AfPteyaPPkaIoR0MKp-A7uXGO1dUNK-mZ8L_CA4Yfi6g-g&oe=685EE91C',
        'https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/480912062_614922188133261_8951084102823685883_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_ohc=Ls_prxCaaoEQ7kNvwFyuUIH&_nc_oc=AdkMI8ju3Af1HsdBStQMnrV4teS9jfBuXkEqaY0rHk5wCVAiIrKx_S6J7-qZbGiY8KNJEhh7eF6IKh38_p2s_8tU&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=qnCrf1YMN0ouPRuc_mW6ew&oh=00_AfM7bjuLaArMK0ZyVeAK5Vm0k4b7TMNjaZXyzosurF9HhQ&oe=685EC164',
        'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/480974120_614920928133387_7333829550364903289_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=f727a1&_nc_ohc=4dolkNhz3N0Q7kNvwHOP-6N&_nc_oc=AdkmBm6ltkDxsz4jUPzT09EmC3huQ4nt2Ik3BX5SmEqNPDtxn4Jdzkfink7zGVyP4_8GRiet1rW8FXevpdfaze4r&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=hCDcg3GXaH4_vybNfDmCjA&oh=00_AfMYfpT0TVz09e5yMYOPx17inKWiZ4OKYS_uO8yvxT0jsw&oe=685EC3C8',
        'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/480882934_614922371466576_3747578024373552794_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_ohc=NnT5I5dALPoQ7kNvwEyN8n_&_nc_oc=AdncLqTZ2IMitvKKfYhIypzPrujVOkknQixT5qfts6U-43T44A6Gs36vEZri1hPiTrkAS4caBznCQ5m5y31YP9uY&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=V8z7M5HrJvIwbJZJEt2dzA&oh=00_AfO7Fe9-eofen3bd0or9RWhNlTeQCHUBQfwbSUm4ksC82Q&oe=685EC8DB',

    ]

  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Smart Class Room' imageUrl='https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/480878222_614922071466606_2277368641875874440_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=f727a1&_nc_ohc=4ruteiKsIKsQ7kNvwE-zyB-&_nc_oc=AdlQ5mxRjYTrcGpzQkKGmQQot3vw1_D-cZ1AWryATJsSfC4T9TP2zWRwsilchcZU8i_vxGP_Z0osL62_XeT5E-BF&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=RqS6kuOKYXLrp8sC9ON0MA&oh=00_AfPYVJDaKd-hSDzgHnKNdpOEbFYyX5nTki2UWnvXadO9bw&oe=685EC608'/>
          <div className="max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {/* Sidebar */}
        <Sidebar/>
        {/* Main Content */}
        <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/481298278_614922208133259_4690817542050028159_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=f727a1&_nc_ohc=5uPi9scPl_YQ7kNvwFnMB3P&_nc_oc=AdkKuEzmvD-D7E_GMZ5uxQh8aDLzVYUXD1uFrAw29QS3b4IG-Mpr7P0zdUDQCT-axZPSAL2QHpYGDm3Sv-5_2bkc&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=vnV8czk1zrwx-PUHLeDXcQ&oh=00_AfNsaaKb1ywGppbrBHoZuNAqU7OVAZIyL6RFTSmaCU4fqA&oe=685EC83C"
                alt="Classroom"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center mt-[-20px]">
              <h1 className="text-4xl font-extrabold text-red-600 mb-4 leading-tight">
                Smart Class 
              </h1>
              <p className="text-lg text-gray-600 tracking-normal leading-relaxed text-justify mb-6">
                Our school is equipped with state-of-the-art Smart Classrooms that provide students with an interactive and engaging learning experience. These classrooms are designed to enhance the teaching and learning process through the use of advanced technology, including interactive whiteboards, projectors, and multimedia resources. Our Smart Classrooms foster a dynamic learning environment where students can collaborate, explore, and develop critical thinking skills.
                The integration of technology in our classrooms allows for a more personalized and effective learning experience, enabling students to grasp complex concepts with ease. Our teachers utilize these resources to create interactive lessons that cater to different learning styles, ensuring that every student has the opportunity to excel academically.
                We believe that Smart Classrooms are essential in preparing our students for the future, equipping them with the skills and knowledge they need to thrive in a rapidly changing world. By embracing technology in education, we aim to inspire a love for learning and foster a culture of innovation among our students.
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
                  ClassRoom
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                 Smart Board
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Interactive Learning
                </span>
                 <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                     Multimedia Resources
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                   Robotics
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
    {classImages.map((src, index) => (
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

export default SmartClass