import React from 'react'
import Intro from '../components/Intro'
import About from '../components/About'
import gdbuilding from '../assets/gdbuilding.webp';

function OurStory() {
  return (
    <div>
        <Intro facility='Story' imageUrl={gdbuilding}/>
        <About/>
    </div>
  )
}

export default OurStory