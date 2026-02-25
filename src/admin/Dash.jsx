import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HomeLayout from '../layout/HomeLayout';
import { FaChalkboardTeacher, FaFileAlt, FaIcons, FaUserGraduate } from 'react-icons/fa';

function Dash() {
    const navigate = useNavigate();
          
    useEffect(()=>{
      const loggedIn = sessionStorage.getItem("loggedIn");
      if(!loggedIn || loggedIn !== "true"){
      
          navigate('/login')
            alert('Kindly Login. To access Dashboard!')
      }
    },[navigate]);

    const handleLogout = () => {
        
    }
  return (
    <HomeLayout>
           <div className="relative py-12 px-4 bg-gradient-to-br w-full from-green-50 to-blue-50 min-h-screen overflow-scroll">
      {/* Subtle background accent */}
      <div
        className="absolute inset-0 opacity-20 bg-gradient-to-tr from-teal-200 via-white to-blue-200 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto space-y-12 ">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-700">
            Quick overview of students, teachers & classes
          </p>
        </header>

        {/* Summary Cards */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {[
            {
              label: 'Students',
              value: '',
              icon: FaUserGraduate,
              accent: 'from-purple-500 to-indigo-500'
            },
            {
              label: 'Teachers',
              value: '',
              icon: FaChalkboardTeacher,
              accent: 'from-green-400 to-emerald-500'
            },
            {
              label: 'Classes',
              value: '',
              icon: FaFileAlt,
              accent: 'from-yellow-400 to-orange-400'
            }
          ].map(({ label, value, icon: Icon, accent }) => (
            <div
              key={label}
              className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-6 hover:bg-white/30 transition"
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`p-4 bg-gradient-to-br ${accent} rounded-full text-white`}
                >
                  <FaIcons className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800">
                    {label}
                  </h3>
                  <p className="text-2xl font-bold text-gray-900">
                    {value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Management Panels */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {/* Left Panel */}
          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-6 transition hover:bg-white/30">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Manage Website Content
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Notices and Announcements',
                  desc: 'Post important announcements for students and staff.',
                  btnText: 'Manage',
                  onClick: () => navigate('/dashboard/deletenotice'),
                  btnColor: 'bg-green-500 hover:bg-green-600'
                },
                {
                  title: 'Manage Faculty',
                  desc: 'Keep the school’s Faculty details up-to-date.',
                  btnText: 'Manage',
                  onClick: () => navigate('/deletefaculty'),
                  btnColor: 'bg-yellow-500 hover:bg-yellow-600'
                },
                {
                  title:'Manage JobPosts',
                  desc:'You can Delete and Update Job Post details. to click here',
                  btnText:'Manage',
                  onClick:() => navigate('/dashboard/deletepost'),
                  btnColor:'bg-red-500  hover:bg-red-800'
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-lg p-4 flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    onClick={item.onClick}
                    className={`px-4 py-1 text-white text-sm font-semibold rounded-full transition ${item.btnColor}`}
                  >
                    {item.btnText}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-6 transition hover:bg-white/30">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Manage Gallery & Results
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Manage Gallery',
                  desc: 'Add, remove, or update images in the school gallery.',
                  actions: [
                    { text: 'Upload', path: '/uploadimage', color: 'bg-indigo-500 hover:bg-indigo-600' },
                    { text: 'Delete/Update', path: '/deleteimage', color: 'bg-pink-500 hover:bg-pink-600' }
                  ]
                },
                {
                  title: 'Manage Results',
                  desc: "Upload or update students' examination results.",
                  actions: [
                    { text: 'Manage Results', path: '/manageresults', color: 'bg-red-500 hover:bg-red-600' }
                  ]
                }
              ].map((section) => (
                <div
                  key={section.title}
                  className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-lg p-4"
                >
                  <h4 className="font-medium text-gray-800">
                    {section.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-2">
                    {section.desc}
                  </p>
                  <div className="flex space-x-3">
                    {section.actions.map((action) => (
                      <button
                        key={action.text}
                        onClick={() => navigate(action.path)}
                        className={`px-4 py-1 text-white text-sm font-semibold rounded-full transition ${action.color}`}
                      >
                        {action.text}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    </HomeLayout>
  )
}

export default Dash