import { Eye, EyeIcon, Heart, Star, Target, TargetIcon } from 'lucide-react';
import React, { useEffect, useRef } from 'react'

function About() {
    const sectionRef = useRef(null);

     useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in-element');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
     <section id="about" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Us Section */}
        <div className="text-center mb-16 fade-in-element">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-transparent font-primary bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">G.D Goenka Public School</span>
          </h2>
          <p className="text-xl font-primary text-gray-600 max-w-3xl mx-auto">
            For over three decades, Gd Goenka Public School has been at the forefront of educational excellence, 
            nurturing young minds and preparing students for success in an ever-changing world.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="fade-in-element">
            <img
              src="https://lh3.googleusercontent.com/p/AF1QipMa2KkY9U2YQMiBfkytF5YisIrOm-wnjNDrJ3pC=s1360-w1360-h1020-rw"
              alt="Students learning"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          
          <div className="fade-in-element">
            {/* <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3> */}
            <p className="text-gray-600 mb-0 font-primary leading-relaxed">
             G.D. Goenka Public School Bettiah is one of the best top 10 convent CO-ED CBSE schools in Bettiah BIhar. The flourishing branch in Bettiah will be a great stepping stone for your child’s bright future. In the past decade many schools had come up in the city, but G.D. Goenka Public School continues to be in the list of top 10 schools in Bettiah BIhar.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed font-primary ">
              Your child will get the best infrastructural facilities, high-tech labs, well-stocked library, guidance of experienced and expert teachers, and a conducive environment. It started with a dream – a glorious vision to create an ambience conducive to creative learning. An innovative direction towards providing Global education with its feet firmly grounded in the Indian Soil. A humble endeavor to touch the grandest heights of excellence in Education. A school with a difference! A school that will become a trendsetter in the quality of facilities and its gamut of opportunities.
            </p>
            
            {/* <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-2xl font-bold text-blue-600"></div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-2xl font-bold text-teal-600"></div>
                <div className="text-sm text-gray-600">Alumni Network</div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Mission & Vision */}
        <div id='#mission' className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="bg-neutral-50 rounded-2xl shadow-none border p-8 fade-in-element transform hover:scale-105 transition-all duration-300">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <TargetIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-cursiv text-red-500 mb-4">Our Mission</h3>
            <p className="text-gray-600 font-primary leading-relaxed">
              To provide exceptional education that empowers students to achieve their full potential, 
              develop critical thinking skills, and become responsible global citizens who contribute 
              positively to society through innovation, integrity, and service.
            </p>
          </div>

          <div className="bg-neutral-50 rounded-2xl shadow-none border p-8 fade-in-element transform hover:scale-105 transition-all duration-300">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <EyeIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-3xl font-extrabold font-cursiv text-green-500  mb-4">Our Vision</h3>
            <p className="text-gray-600 font-primary leading-relaxed">
              To be recognized as a leading educational institution that cultivates lifelong learners, 
              innovative thinkers, and compassionate leaders who shape the future through excellence, 
              collaboration, and sustainable practices.
            </p>
          </div>
        </div>

        {/* Core Values */}
        {/* <div className="text-center fade-in-element">
          <h3 className="text-3xl font-bold text-gray-900 mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Compassion', description: 'Caring for our community and the world around us' },
              { icon: Star, title: 'Excellence', description: 'Striving for the highest standards in everything we do' },
              { icon: Target, title: 'Integrity', description: 'Acting with honesty, respect, and moral principles' },
              { icon: Eye, title: 'Innovation', description: 'Embracing creativity and forward-thinking approaches' }
            ].map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-10 w-10 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default About