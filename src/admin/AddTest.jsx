import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import HomeLayout from '../layout/HomeLayout';

function AddTest() {
     const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState();

  const navigate = useNavigate();

  const handleUpload = async(e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append('name',name);
    formData.append('details',details);
    formData.append('photo',photo);

     try {
      const res = await axios.post(
        "https://gdgoenkabettiah.com/gdapi/addtestimonial.php",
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
        setTitle("");
        setDescription("");
        setPhoto("");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      setMessage("Error uploading file");
    } 

   
  }
  return (
    <HomeLayout>
      <div className="flex w-full bg-gradient-to-br from-blue-900/80 to-blue-800/20 items-center justify-center min-h-screen ">
        <div className="bg-green-200/40 shadow-lg border border-spacing-8  border-green-300 rounded-none p-8 md:w-1/2 lg:w-1/3">
          <h2 className="text-2xl font-bold mb-6 transform uppercase text-rose-500 text-center">
            Add Testimoniall
          </h2>
          {message && (
            <div className="mb-4 text-center text-sm text-gray-700">
              {message}
            </div>
          )}
          <form onSubmit={handleUpload} className="space-y-6">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-bold transform uppercase text-gray-700"
              >
                Parents Name
              </label>
              <input
                type="text"
                placeholder="Enter Parent's Name"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-none shadow-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="details"
                className="block text-sm font-medium text-gray-700"
              >
                Write Some Words
              </label>
              <textarea
                id="details"
                name="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows="4"
                placeholder="Details is Optional"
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
                className="w-full py-2 px-4 bg-rose-600 hover:bg-green-700 focus:ring-indigo-500 focus:ring-offset-indigo-200 text-white text-sm leading-5 font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                Upload
              </button>
            </div>
          </form>
          <span className="text-sm text-black">
            Note:This will appear on Parents Testimonial page.
          </span>
        </div>
      </div>
    </HomeLayout>
  )
}

export default AddTest;