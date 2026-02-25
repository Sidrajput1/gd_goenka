import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Footer from './components/Footer'
import Stats from './components/Stats'
import YtVideos from './components/YtVideos'
import Facility from './components/Facility'
import Events from './components/Events'
import NoticesEvents from './academics/NoticesEvents'
import { useNavigate } from 'react-router-dom'
import LatestJob from './components/LatestJob'
import PopUp from './components/PopUp'


function HomePage() {
  const navigate = useNavigate();
  return (
    <div className='h-auto'>
      <button
  className="fixed right-5 top-1/2 transform -translate-y-1/2 -rotate-90 origin-right bg-gradient-to-r from-rose-500 to-orange-600 text-white text-xl uppercase font-semibold py-2 px-4 rounded-tl-md rounded-tr-md shadow-lg hover:scale-105 transition-transform z-50"
  onClick={() => navigate("/contact")} // or use your desired link
>
  Contact Now
</button>
<PopUp/>
    <LatestJob/>
        <Hero/>
        <About/>
        <Stats/>
        <NoticesEvents/>
        <Events/>
        <Facility/>
        {/* <Footer/> */}

    </div>
  )
}

export default HomePage