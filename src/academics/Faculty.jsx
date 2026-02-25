import React, { useEffect, useState } from 'react'
import Intro from '../components/Intro'
import axios from 'axios';

function Faculty() {
  const [faculty,setFacultty] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    const getFaculty = async() => {
        try {
            const res = await axios.get('https://gdgoenkabettiah.com/gdapi/getfacultylist.php');
            setFacultty(res.data.photos);
            setLoading(false);
        } catch (error) {
             console.error("Error fetching gallery data:", error);
        setLoading(false);
        }
    }

    getFaculty();
  },[]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  // if (!faculty || faculty.length === 0) {
  //   return (
  //     <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
  //       No student results found.
  //     </div>
  //   );
  // }
  return (
    <section className='py-8 bg-gradient-to-br from-blue-50 to-gray-50 '>
        <Intro facility='Faculty' imageUrl='https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/494752356_664614599830686_7625060440214975284_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jsq_Qw9tn8UQ7kNvwHGDZ3A&_nc_oc=Adl4fWFO4_3sKA03wKTnTi_DPY4jnBnCiSHavLMTuqWZ05XdKSpwOEtQIQW_d-Xt3wgEGNHCoM0o4q87_ZYcS0Yv&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=YA67-v5TwgEYpyyHpxJVSg&oh=00_AfNnOW4crgiR9kcKTCjWR1XyPs6bRL6HOqTMxm5wscyxAA&oe=686041FB'/>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image Section */}
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/495609011_671877735771039_8776194236010063299_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=rbAzxRg4zvEQ7kNvwEsHJBy&_nc_oc=AdkIAJ3qtUOY8f11670zHILRl4ndFPOcWdqTnkwlCR_54vjng7llJygl5qZvHFWPljTy9XqC5a5mHf31cyeek6mc&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=Kf3EAYhUTU6Af7ZfnoFZKg&oh=00_AfMs-J3yxShWuowDs0V_5mkLo5fdegj3pQ0MVRLB8w-dnw&oe=68601FB4" // Replace with actual photo
            alt="Our Faculty"
            className="w-full h-[450px] object-cover rounded-xl border-4 border-white"
          />
        </div>

        {/* Textual Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Meet Our <span className="bg-gradient-to-r from-teal-500 to-blue-600 text-transparent bg-clip-text">Faculty</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            At <strong>G.D. Goenka Public School</strong>, our educators are more than just teachers—they are mentors, innovators, and lifelong learners. Committed to nurturing every child's potential, our faculty combines deep academic knowledge with a passion for creative learning and personal growth.
          </p>
          <p className="text-gray-600 text-base">
            With a student-centered approach, they foster critical thinking, empathy, and resilience—preparing our learners not just for exams, but for life.
          </p>
          <div className="mt-6">
            <p className="text-sm text-gray-500">Academic Excellence · Integrity · Compassion</p>
          </div>
        </div>
      </div>
     
         <div className="max-w-7xl mx-auto px-4 py-16 ">
        {(!faculty || faculty.length === 0) ? (
      <div className="text-center text-gray-500 py-20 text-lg">
        No Faculty found.
      </div>
    ) : (
        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-6">
          {faculty.map((result, index) => (
            <div
              key={index}
              className="group overflow-hidden w-80 rounded-lg shadow-lg relative"
            >
            <div className="relative h-56">
              <img
                src={`https://gdgoenkabettiah.com/gdapi/${result.image_url.replace(
                  "./",
                  ""
                )}`}
                alt={result.title}
                className="w-full h-full object-contain transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-300" />
              </div>
              <div className="p-5 text-center">
              <h2 className="text-xl font-semibold text-gray-800">{result.name}</h2>
              <span className="text-sm text-gray-800 mt-1"> {result.title}</span>
              <span className="text-2xl font-bold text-teal-600 mt-2"> {result.details}</span>
              </div>
            </div>
          ))}
        </div>
         )}
      </div>

    </section>
  )
}

export default Faculty