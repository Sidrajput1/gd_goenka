import React, { useState } from 'react'
import HomeLayout from '../layout/HomeLayout'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddFaculty() {
    const [name,setName] = useState("");
    const [title,setTitle] = useState("");
    const [details,setDetails] = useState("");
    const [photo,setPhoto] = useState("");
    const [message,setMessage] = useState("");
    const navigate = useNavigate();

      const handleUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("title", title);
    formData.append("details", details);
    formData.append("photo", photo);

    try {
      const res = await axios.post(
        "https://gdgoenkabettiah.com/gdapi/addfaculty.php",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      setMessage(res.data.message);
      if (res.data.success === true) {
        navigate("/dashboard");
        setName("")
        setTitle("");
        setDetails("");
        setPhoto("");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      setMessage("Error uploading file");
    }
  };
  return (
    <HomeLayout>
         <div className="flex w-full items-center justify-center min-h-screen ">
        <div className="bg-stone-100 shadow-lg rounded-lg p-8 md:w-1/2 lg:w-1/3">
          <h2 className="text-2xl transform uppercase text-amber-900 font-bold mb-6 text-center">
            Add Faculty/Staff
          </h2>
          {message && (
            <div className="mb-4 text-center text-sm text-gray-700">
              {message}
            </div>
          )}
          <form onSubmit={handleUpload} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-bold text-gray-700"
              >
               Enter Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder='Enter Name'
              />
            </div>
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700"
              >
               Enter Role (Title)
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder='e.g Teacher or other'
              />
            </div>
            <div>
              <label
                htmlFor="details"
                className="block text-sm font-medium text-gray-700"
              >
                Details  (Optional)
              </label>
              <textarea
                id="details"
                name="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows="4"
                placeholder="Enter details about the faculty or staff member"
                className="mt-1 p-3 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              ></textarea>
            </div>
            <div>
              <label
                htmlFor="photo"
                className="block text-sm font-medium text-gray-700"
              >
                Photo
              </label>
              <input
                type="file"
                id="photo"
                name="photo"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full py-2 px-4 bg-amber-600 hover:bg-indigo-700 focus:ring-indigo-500 focus:ring-offset-indigo-200 text-white text-sm leading-5 font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                Upload
              </button>
            </div>
          </form>
          <spna className='text-sm tracking-tight'>This will appear on your faculty page. academics - faculty </spna>
        </div>
      </div>
    </HomeLayout>
  )
}

export default AddFaculty