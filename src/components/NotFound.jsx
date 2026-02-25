
import React from 'react'
import {Link, useNavigate} from 'react-router-dom';
function NotFound() {
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-lg text-gray-600 mt-2">Oops! The page you're looking for doesn't exist.</p>
      <Link to={'/'}  className="mt-4 px-6 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600">
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound;