import axios from 'axios';
import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function LatestJob() {
    const [job, setJob] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const  [visible,setVisible] = useState(true);

 

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(
          "https://gdgoenkabettiah.com/gdapi/get_jobpost.php"
        );
        if (res.data.success === true) {
          // Sort by date descending so latest appears first
          const sortedJobs = res.data.data.sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at)
          );
          setJob(sortedJobs);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching job posts:", error);
      }
    };

    fetchPost();
  }, []);

   if (!visible || job.length === 0) return null;

  if (loading) {
    return (
      <div className="flex items-center justify-center text-red-400">
        Loading....
      </div>
    );
  }
  return (
    // <div className='fixed right-0 top-1/3 transform -translate-y-1/2  origin-right bg-gradient-to-r from-rose-500 to-orange-600 text-white text-xl uppercase font-semibold py-2 px-4 rounded-tl-md rounded-tr-md shadow-lg hover:scale-105 transition-transform z-50'>
    //      {job.length > 0 && (
    //         <div className="bg-white rounded-lg shadow-md p-8 sticky top-24  self-start">
    //           <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">Latest Job</h3>
    //           <div className="border-t pt-4">
    //             <h4 className="text-md font-semibold text-blue-700">
    //               {job[0].title}
    //             </h4>
    //             <p className="text-sm text-gray-600 mt-1">
    //               {job[0].details.length > 100
    //                 ? job[0].details.substring(0, 100) + "..."
    //                 : job[0].details}
    //             </p>
    //             <p className="text-xs text-gray-500 mt-2">
    //               Posted on: {new Date(job[0].created_at).toLocaleDateString()}
    //             </p>
    //             <button
    //               onClick={() => navigate("/career")}
    //               className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
    //             >
    //               Apply Now
    //             </button>
    //           </div>
    //         </div>
    //       )}
    // </div>
    <div className="fixed right-0 top-1/3 transform -translate-y-1/2 z-50">
      {/* Vertical Button */}
      <div className="rotate-90 origin-right bg-gradient-to-r from-rose-500 to-orange-600 text-white text-sm font-semibold py-2 px-4 rounded-tl-md rounded-tr-md cursor-pointer hover:scale-105 transition"
        onClick={() => setVisible(false)}
      >
        ✖ Close
      </div>

      {/* Job Card */}
      <div className="mt-4 z-20 bg-white rounded-none p-6 w-[320px] border border-gray-200 relative">
        {/* Dismiss Icon (top right inside card) */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Latest Job</h3>
        <div className="border-t pt-4 space-y-2">
          <h4 className="font-semibold text-blue-700">{job[0].title}</h4>
          <p className="text-sm text-gray-600">
            {job[0].details.length > 100
              ? job[0].details.substring(0, 100) + '...'
              : job[0].details}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Posted on: {new Date(job[0].created_at).toLocaleDateString()}
          </p>
          <button
            onClick={() => navigate('/career')}
            className="mt-4 w-full bg-gradient-to-r from-rose-500 to-rose-800 hover:from-blue-600 hover:to-teal-600 text-white font-semibold py-2 px-4 rounded-md transition-all"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default LatestJob