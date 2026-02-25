import React from 'react'
import { FaBell, FaChalkboardTeacher, FaCogs, FaHome, FaImage, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa'
import { BsFillFileEarmarkPostFill } from "react-icons/bs";
import { MdOutlinePostAdd, MdOutlineRateReview } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom'
import { PiStudent } from "react-icons/pi";
import axios from 'axios';

function HomeLayout({children}) {

   const navigate = useNavigate();


    const handleLogout = async() => {
       try {
      const response = await axios.post(
        "https://gdgoenkabettiah.com/gdapi/logout.php",
        {},
        {
          withCredentials: true, // to include cookies in the request
        }
      );
      console.log(response);

      if (response.data.success) {
        sessionStorage.clear();
        // toast.success('Logout successful!');
        navigate("/"); // Redirect to login page or another appropriate page
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please try again.");
    }
    }
  return (
        <div className="flex flex-col lg:flex-row md:h-auto h-[90vh] overflow-scroll z-50 bg-gray-200">
      <div className="w-full lg:w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 text-center text-red-500 font-bold text-xl border-b border-gray-100">
          Admin Dashboard
        </div>
        <nav className="flex-1 p-4 font-bold">
          <ul>
            <li className="mb-2">
              <Link
                to="/"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaHome className="mr-2" />
                Home
              </Link>
              <Link
                to="/dashboard"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaTachometerAlt className="mr-2" />
                Dashboard
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/dashboard/uploadimage"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaImage className="mr-2" />
                Add Image
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/dashboard/add-notice"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaBell className="mr-2" />
                Add Notice
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/dashboard/add-result"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <PiStudent   className="mr-2" />
                Upload Result
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/dashboard/add-faculty"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaChalkboardTeacher className="mr-2" />
                Add Faculty
              </Link>
            </li>
             <li className="mb-2">
              <Link
                to="/dashboard/add-job"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <MdOutlinePostAdd  className="mr-2" />
                Add Job Post
              </Link>
            </li>
            <li className='mb-2'>
              <Link to='/dashboard/addparent-testimonial'
                className='flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded'
              > 
                <MdOutlineRateReview className="mr-2" />
                Add Parents testimonial
              </Link>

            </li>
             <li className='mb-2'>
              <Link to='/dashboard/add-popup'
                className='flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded'
              > 
                <MdOutlineRateReview className="mr-2" />
                Add Pop Up
              </Link>

            </li>
             <li className="mb-2">
              <Link
                to="/dashboard/get-resume"
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <BsFillFileEarmarkPostFill className="mr-2" />
                Get Resumes
              </Link>
            </li>
            <li className="mt-auto">
              <button
                onClick={handleLogout}
                className="flex items-center p-2 text-gray-200 hover:bg-gray-700 rounded"
              >
                <FaSignOutAlt className="mr-2" />
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>
      {children}
    </div>

  )
}

export default HomeLayout