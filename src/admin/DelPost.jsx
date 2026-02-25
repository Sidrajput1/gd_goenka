import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import HomeLayout from '../layout/HomeLayout';

function DelPost() {
    const [posts,setPosts] = useState([]);

    const navigate = useNavigate();

    const fetchPost = async () => {
    try {
      const res = await axios.get(
        "https://gdgoenkabettiah.com/gdapi/get_jobpost.php"
      );
      console.log("FullResponse:", res.data); // Log the entire response

      if (res.data.success) {
        //console.log('Fetched Notices:', res.data.data);
        setPosts(res.data.data || []);
       // alert("Post fetched successfully");
      } else {
        console.error("Error in response:", res.data.message);
        //toast.error('Failed to fetch notices. Please try again later.');
      }
    } catch (error) {
      console.error("Error fetching notices:", error);
      //toast.error('Failed to fetch notices. Please try again later.');
    }
  };

  useEffect(() => {
    fetchPost();
  },[]);

  const deletePost = async (id) => {
    try {
      await axios.delete(
        `https://gdgoenkabettiah.com/gdapi/del_jobpost.php?id=${id}`
      );
      setPosts(posts.filter((post) => post.id !== id));
      alert("Job Post deleted successfully");
    } catch (error) {
      console.error("Error deleting notice:", error);
      //toast.error('Failed to delete notice. Please try again later.');
    }
  };
  return (
   <HomeLayout>
          <div className="container h-[90vh] overflow-scroll mx-auto px-4 py-6">
        <div className="notice-board bg-white rounded-lg shadow-sm p-4 max-w-full mx-auto">
          <h2 className="text-3xl transform uppercase font-bold text-center text-red-800 mb-6">
            Job Post
          </h2>

          {posts.length > 0 ? (
            <ul className="space-y-6">
              {posts.map((post) => (
                <li key={post.id} className="border-b pb-4">
                  <h3 className="text-2xl font-semibold text-gray-700">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mt-2">{post.details}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Created at: {new Date(post.created_at).toLocaleString()}
                  </p>
                  {/* <p className="text-sm text-gray-500">
                    Updated at: {new Date(post.updated_at).toLocaleString()}
                  </p> */}
                 
                    <div className="mt-4 flex space-x-4">
                      <button
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300"
                        onClick={() => deletePost(post.id)}
                      >
                        Delete
                      </button>
                      {/* <Link
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300"
                        to={`/notice/${notice.id}/update`}
                      >
                        Update
                      </Link> */}
                    </div>
                  
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center">No Post found</p>
          )}
        </div>
      </div>
    </HomeLayout>
  );
}

export default DelPost