import { Award, Calendar, Play, Users2 } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';

function YtVideos() {
    const videos = [
    {
      id: '5gbQU0pbK6Y?si=PX0_tM2Do4Qdis2u',
      title: 'Director Maam with a mothers touch ',
      description: '',
      duration: '4:45',
      category: 'Mothers Day'
    },
    {
      id: 'cVehQISJNsE?si=ZLBj6SXF-bjBy8gf',
      title: 'Mothers Day 2025',
      description: 'There’s no love like a mother’s love. 💕This Mothers Day, we asked our little stars to express what “MOM” means to them — through smiles, songs, drawings, and love-filled words. ',
      duration: '1:09:01',
      category: 'Events'
    },
    {
      id: 'XGVUyHXz4kw?si=mv6Xw_MdiMBPN9JO',
      title: 'Chhath Puja Celebrations',
      description: 'As the Goenkan family comes together to celebrate Chhath Puja, we embrace the spirit of gratitude, faith, and devotion',
      duration: '4:49',
      category: 'Events'
    },
    {
      id: 'gZK8vkqF8Uo?si=50RZjZzpj3hJm7Gz',
      title: 'RAMAYAN Presentation',
      description: 'Our talented students brought the timeless epic Ramayan to life on stage, captivating the audience with their stellar performances.',
      duration: '9:29',
      category: 'Events'
    },
    {
      id: 'xHLFTHoseCQ?si=IeXN6LVG-OOK6fYN',
      title: 'Santa and Ice Age Craft Activity',
      description: 'Our Grade 2 students embraced the holiday season with a delightful Santa and Ice Age Craft Activity!',
      duration: '3:14',
      category: 'Activity'
    },
    {
      id: 'P2gWj9mp5SI?si=oUVp25-jxP63vkOc',
      title: 'Verb To Be’ Activity',
      description: 'Our Grade 2 students explored the world of grammar with a fun and interactive',
      duration: '3:20',
      category: 'Activity'
    }
  ];

  const categories = [
    { name: 'Campus Life', icon: Users2, color: 'text-blue-600' },
    { name: 'Alumni', icon: Award, color: 'text-emerald-600' },
    { name: 'Academics', icon: Calendar, color: 'text-purple-600' },
    { name: 'Events', icon: Play, color: 'text-red-600' }
  ];

  const navigate = useNavigate();

  return (
     <section id="videos" >
      
        {/* <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            School <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 font-cursiv to-teal-600">Events</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get an inside look at life at Greenwood Academy through our collection of videos
          </p>
        </div> */}

        {/* Featured Video */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-r from-blue-600 to-teal-600 flex items-center justify-center">
                <iframe
                  src="https://www.youtube.com/embed/mY7KIHu0eQc?si=IXIB4hJiJp8c5Ki-"
                  title="Featured School Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Roots of Trust, Wings of Hope: Parents Feedback 
              </h3>
              <p className="text-gray-600 mb-4">
                Join us for an exclusive look at what makes Greenwood Academy special. 
                From our innovative classrooms to our vibrant student community, 
                discover why students and parents choose us for their educational journey.
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center space-x-1">
                  <Play className="h-4 w-4" />
                  <span>3:47</span>
                </span>
                {/* <span>•</span>
                <span>2.5M views</span>
                <span>•</span>
                <span>3 months ago</span> */}
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div key={index} className="bg-white rounded-xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 group">
              <div className="relative">
                <div className="aspect-video bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center relative overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
                <div className="absolute bottom-2 right-2">
                  <span className="bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                    {video.duration}
                  </span>
                </div>
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    video.category === 'Campus Life' ? 'bg-blue-100 text-blue-800' :
                    video.category === 'Alumni' ? 'bg-emerald-100 text-emerald-800' :
                    video.category === 'Academics' ? 'bg-purple-100 text-purple-800' :
                    video.category === 'Events' ? 'bg-red-100 text-red-800' :
                    video.category === 'Facilities' ? 'bg-amber-100 text-amber-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {video.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Play className="h-3 w-3" />
                    <span>{Math.floor(Math.random() * 50)}K views</span>
                  </span>
                  <span>{Math.floor(Math.random() * 12) + 1} months ago</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Subscribe to Our YouTube Channel</h3>
            <p className="text-blue-100 mb-6">
              Stay updated with the latest videos, events, and announcements from G.D Goenka Public Shool
            </p>
            <a href='https://www.youtube.com/@GDGoenkaPublicSchoolBettiah' target='_blank' className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
              Show More
            </a>
          </div>
        </div>
      
    </section>
  )
}

export default YtVideos