import React from 'react'
import Intro from '../components/Intro'
import Sidebar from '../components/Sidebar'

function Library() {
  const libraryImage = [
    'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499232264_681067938185352_5831209144997582023_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=cCBrtIDM02UQ7kNvwHuw6OH&_nc_oc=Adl249NBvuUmktz_p5YjRpplpHEC7RxjICQov-_KQ_9iQgHWMQ6ahFvp8LFepdUg6FkJrZSF5tVVKAyQdBwSwj2o&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=ooEjI7DJysB95rDbv_xTog&oh=00_AfN2-isTyL8dmlN4KCEBc7hZUm0ccoSHL6EgHFLo8r3TYg&oe=685F1CC5',
    'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/495648445_681067908185355_1171230660684394031_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=lyQCTVisgEsQ7kNvwFY8_uA&_nc_oc=AdkustO3dt-ssl2MvVKXGz3VltyyOidNo6G-4NjyCJ6b-B2xnLxDIT61HvQns0wAkT_2JYpRcsOxuXRyXODQhEO6&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=J6P3DW3MQ-0ipu4D-rRbjw&oh=00_AfOdaDcGs2RMDwQGqoHZQK9ClyCcgtYIfDPYAjjeONJu-w&oe=685F13DE',
    'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/499495193_681067834852029_4454572172217007842_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=_ads6EjVRS0Q7kNvwECaW9N&_nc_oc=Adld7HRSjPOD2lyt7oSRuZ13syNkEdowGoFa1tcAVvcXdJ64XHDwpDbtZA58SVgSMS1MztC17HiisaeLYKyLkkKC&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=Yxd0seGIO9QtxMJD4nd9_w&oh=00_AfMOfxD-mRaEIqjZR5qeYSAWDgz-7rm__O9frNnnsghkSw&oe=685EFC0F',
  ]
  return (
    <section className='py-16 bg-gradient-to-br from-gray-50 to-blue-50'>
        <Intro facility='Library' imageUrl='https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/495152801_681068354851977_3118624124297040959_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=k3mKUbPWfNIQ7kNvwGHHNBF&_nc_oc=AdmGGGbxSTIdUEVBmceTicHqTcOGpYzpPO_jjiNgYjtV_zM-qQxUF35Oo4KkabLpKuHCaIOa-T2GnsU-16uY1epk&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=eZo3kcGrzPXzfi8RCGCdDQ&oh=00_AfOOuEZwI1B8HYOIE9V0ziWp6h2_WzTE0QOGdooyYR_qkA&oe=685F1462'/>
        <div className='max-w-7xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 px-4'>
          <Sidebar/>
           <div className="md:col-span-3">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/494199503_681067904852022_9098595980535040466_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=qlbaFPmgtG0Q7kNvwFFZGFd&_nc_oc=Adltl5eTiLXadEVFswONxfFMqho0tC7ueW0OQMfc48e-_hNy_XFY8fUumyxQLnRFAOQ8TzyeGlp1tEFh3Ev5fGXo&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=HDAlTmVO78PBZpj1ZtMrSg&oh=00_AfMOSZLSpnzeJdhp7s7eAKSztUVOYtTfTAuOgtohvhiHZQ&oe=685EF130"
                alt="library"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center mt-[-20px]">
              <h1 className="text-4xl font-extrabold text-red-600 mb-4 leading-tight">
                Library
              </h1>
              <p className="text-lg text-gray-600 tracking-normal leading-relaxed text-justify mb-6">
               Our school library is a treasure trove of knowledge and resources, designed to foster a love for reading and learning among our students. With a vast collection of books, journals, and digital resources, the library serves as a hub for academic exploration and personal growth. Our dedicated librarians curate a diverse selection of materials that cater to various interests and reading levels, ensuring that every student finds something that captivates their imagination.
               The library is equipped with comfortable reading areas, study spaces, and access to computers, providing an inviting environment for students to immerse themselves in their studies or simply enjoy a good book. Regular reading programs, book clubs, and author visits are organized to encourage a culture of reading and critical thinking.
               We believe that a well-resourced library is essential in nurturing a lifelong love for learning and empowering our students to become informed and engaged citizens. By providing access to a wide range of literature and information, we aim to inspire curiosity, creativity, and a passion for knowledge that extends beyond the classroom.
              </p>
              <br />
             
            </div>
          </div>
           <div className=" mt-10 flex flex-wrap justify-between gap-3 mb-4">
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Books
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                  Reading Area
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm rounded-full shadow-md">
                    Study Space
                </span>
                
                 
              </div>
        </div>

        </div>
         <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Photo Gallery</h2> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {libraryImage.map((src, index) => (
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

export default Library