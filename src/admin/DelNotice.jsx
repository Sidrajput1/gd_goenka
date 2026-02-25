import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import HomeLayout from '../layout/HomeLayout';
import axios from 'axios';

function DelNotice() {

    const [notices,setNotices] = useState([]);
    const navigate = useNavigate();

    //const [isLoggedIn, setIsLoggedIn] = useState(null);

      const fetchNotices = async () => {
    try {
      const res = await axios.get(
        "https://gdgoenkabettiah.com/gdapi/get_notices.php"
      );
      console.log("FullResponse:", res.data); // Log the entire response

      if (res.data.success) {
        //console.log('Fetched Notices:', res.data.data);
        setNotices(res.data.data || []);
        alert("Notice fetched successfully");
      } else {
        console.error("Error in response:", res.data.message);
        //toast.error('Failed to fetch notices. Please try again later.');
      }
    } catch (error) {
      console.error("Error fetching notices:", error);
      //toast.error('Failed to fetch notices. Please try again later.');
    }
  };

  const checkLoginStatus = () => {
    const loggedIn = sessionStorage.getItem("loggedIn");
    setIsLoggedIn(loggedIn === "true");
  };

  useEffect(() => {
    fetchNotices();
    //checkLoginStatus();
  }, []);

  const deleteNotice = async (id) => {
    try {
      await axios.delete(
        `https://gdgoenkabettiah.com/gdapi/delete_notice.php?id=${id}`
      );
      setNotices(notices.filter((notice) => notice.id !== id));
      alert("Notice deleted successfully");
    } catch (error) {
      console.error("Error deleting notice:", error);
      //toast.error('Failed to delete notice. Please try again later.');
    }
  };
  return (
    <HomeLayout>
          <div className="container h-[90vh] overflow-scroll mx-auto px-4 py-6">
        <div className="notice-board bg-white rounded-lg shadow-md p-4 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Notice Board
          </h2>

          {notices.length > 0 ? (
            <ul className="space-y-6">
              {notices.map((notice) => (
                <li key={notice.id} className="border-b pb-4">
                  <h3 className="text-2xl font-semibold text-gray-700">
                    {notice.title}
                  </h3>
                  <p className="text-gray-600 mt-2">{notice.details}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Created at: {new Date(notice.created_at).toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">
                    Updated at: {new Date(notice.updated_at).toLocaleString()}
                  </p>
                 
                    <div className="mt-4 flex space-x-4">
                      <button
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300"
                        onClick={() => deleteNotice(notice.id)}
                      >
                        Delete
                      </button>
                      <Link
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
                        to={`/notice/${notice.id}/update`}
                      >
                        Update
                      </Link>
                    </div>
                  
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No notices found</p>
          )}
        </div>
      </div>
    </HomeLayout>
  )
}

export default DelNotice