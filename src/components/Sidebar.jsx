import React from 'react'
import { useNavigate } from 'react-router-dom'

function Sidebar() {
  const navigate = useNavigate();
  return (
    <div>
        <aside className="md:col-span-1">
          <div className="bg-gray-100 rounded-xl shadow-inner shadow-yellow-400 cursor-pointer p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4"> Facilities</h2>
            <ul className="space-y-3  p-2 text-blue-600 font-medium">
              <li onClick={()=>navigate('/sports')} className="hover:text-blue-800 border-b py-1 transition">Sports Facility</li>
              <li onClick={()=>navigate('/music&aerobic')} className="hover:text-blue-800 border-b py-1 transition">Music Room</li>
              <li onClick={()=>navigate('/library')} className="hover:text-blue-800 border-b py-1 transition">Library</li>
              <li onClick={()=>navigate('/smart-class')} className="hover:text-blue-800 border-b py-1 transition">Smart Class</li>
              <li onClick={()=>navigate('/labs')}  className="hover:text-blue-800 border-b py-1 transition">Science Lab</li>
              <li onClick={()=>navigate('/labs')} className="hover:text-blue-800 border-b py-1 transition">Computer Lab</li>
            </ul>
          </div>
        </aside>

    </div>
  )
}

export default Sidebar