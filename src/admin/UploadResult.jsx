import React, { useState } from "react";
import HomeLayout from "../layout/HomeLayout";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function UploadResult() {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [photo, setPhoto] = useState("");
 const [std,setStd] = useState('');
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleResultUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("marks", marks);
    formData.append("std",std);
    formData.append("photo", photo);

    try {
      const res = await axios.post(
        "https://gdgoenkabettiah.com/gdapi/uploadtopper.php",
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
        setName("");
        setMarks("");
        setStd("");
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
        <div className="bg-teal-100 shadow-lg border border-spacing-4 border-teal-600  rounded-none p-12 md:w-w-1/2 lg:w-1/3">
          <h2 className="text-2xl font-bold mb-6 tracking-tight text-blue-800 text-center">
            Upload Your Student Results
          </h2>
          {message && (
            <div className="mb-4 text-center text-sm text-gray-700">
              {message}
            </div>
          )}
          <form onSubmit={handleResultUpload} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="marks"
                className="block text-sm font-medium text-gray-700"
              >
                Marks
              </label>
              <input
                id="marks"
                name="marks"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                type="text"
                placeholder="Enter Marks"
                //placeholder="Details is Optional"
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
                <label 
                htmlFor="class"
                className="block text-sm font-medium text-gray-700"
                >
                    Class
                </label>
                <input 
                type="text"
                id="std"
                name="std"
                value={std}
                onChange={(e)=> setStd(e.target.value)}
                placeholder="Enter Class"
                className="mt-1 block px-2 py-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                 />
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
                className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500 focus:ring-offset-indigo-200 text-white text-sm leading-5 font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                Upload
              </button>
            </div>
          </form>
          <span className="text-sm tracking-tight">Note: This will appear on your result page.under academics - result</span>
        </div>
      </div>
    </HomeLayout>
  );
}

export default UploadResult;
