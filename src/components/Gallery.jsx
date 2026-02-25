import axios from 'axios';
import React, { useEffect, useState } from 'react'
import sports1 from '../assets/sports1.jpg'

function Gallery() {

  
    const images = [
  sports1,
  'https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/500046901_679515318340614_3390825338667952981_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=o7LI78KcFyEQ7kNvwEI9A5a&_nc_oc=AdnwRqNJrcUwoV_hJJbHKJ4fXfjhaq2EtGKBY-SlawIJsZ_JBMYaKJRmpWPGnD_DDKWj71K3Bo8GRT6BY8ptm-_w&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=RcpD14Yq9nlQGhTS3q5r1g&oh=00_AfPZahsgDXqdxcUkfuVVUIyvIv2Cn_lhfqVnJ1YjPszZaA&oe=685C6F3C',
  'https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/499489170_679515438340602_933879708813822843_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=yb49cRRAbtcQ7kNvwEgCxOS&_nc_oc=Adnm8as0fqFJ7tiEVbVDOJEBtTT-Tbb5I_dlG8q_Oy432QFzLdWWblmhFH4MXPDnAP-8tay3xIzBU0JiQaLO2iLi&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=YrrxXHqejCdYqA2K25PGlw&oh=00_AfOc95tCczZS8-P-k8ZRxVXvlm2DmE3T1fnL_WAqQCeV1Q&oe=685C3BC7',
  'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499266846_679515515007261_6212446842303965486_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=hHvlrNy-kscQ7kNvwF65GRX&_nc_oc=AdnTPb2ttIymlb6Urxpeo_1rDeMep6SDf72-_RBu-Si5L4whH0smFicWwS6nIhEPKTy6PBuWiBYO7dj84VyRCJSg&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=bEIkCWuEZ2agQaLk_UsXnw&oh=00_AfOvd8vWSkFtvz_AoViR7Kh_9riXtCSpdr3OdMey2I5mdA&oe=685C52DB',
  'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499940922_679515281673951_755431768241207909_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=UjgNBIs7FqEQ7kNvwH6EeTX&_nc_oc=Adl5YDSxuXM8XzCaaj0jijRcrOMVDJth9yAZmQ3zjKJFxVA0Iu9xbtrdIAZe1-cAhZT627B2BTLElciq94-ZqoIO&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=e4Dc-kmSjkgESNMED-leaQ&oh=00_AfNSmwNaHkWv0Xq6XinkJwEqkVpIEkH5k5Ly9ILCEbzdsA&oe=685C4535',
  'https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499535552_679515465007266_8057506536872735001_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=cUwvmCd1UesQ7kNvwFpJOCi&_nc_oc=AdmdR6wLWZMqencE0gNjc9Ip_sVn5cp5CzsqP815AS-sq5ir1lAKU5u1myax7ESd5p35sI3XM4nm4lWt1HBBvoCf&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=pjymFKSvPdHmeMy1ZFOLXw&oh=00_AfN5YTHL2DhYklhASHyclmjkGOLaEpnnUzOgmW5vtTgXzA&oe=685C542E',
];




  return (
     <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Photo Gallery</h2> */}

       

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div key={index} className="group overflow-hidden rounded-lg shadow-lg relative">
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">View Image</span>
              </div>
            </div>
          ))}
        </div>
      </div>
  )
}

export default Gallery