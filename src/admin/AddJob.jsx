import React, { useState } from "react";
import HomeLayout from "../layout/HomeLayout";
import axios from "axios";

function AddJob() {
  const [formData, setFormData] = useState({
    title: "",
    details: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("submitting notice:");

      const response = await axios.post(
        "https://gdgoenkabettiah.com/gdapi/addjob.php",
        formData,
        {
          headers: {
            "Content-type": "application/json",
          },
        }
      );
      console.log("Response:", response.data);
      setFormData({
        title: "",
        details: "",
      });
      // setFormData({ title: '', details: '' });
      alert("Post Created Successfully");
    } catch (error) {
      console.error(
        "Error creating notice:",
        error.response?.data?.message || error.message
      );
      alert("Failed to create notice. Please try again.");
    }
  };

  return (
    <HomeLayout>
      <div className="m-auto flex h-screen items-center justify-center md:w-[60%] w-full border-2 ">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xl  p-8 bg-yellow-100 rounded shadow-md"
        >
          <h2 className="text-2xl transform uppercase text-center text-yellow-800 font-bold mb-4">
            JOB POST
          </h2>
          <div className="mb-4">
            <label
              htmlFor="title"
              className="block text-gray-700 font-bold mb-2"
            >
              Job Title:
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="Enter role"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="details"
              className="block text-gray-700 font-bold mb-2"
            >
              Details:
            </label>
            <textarea
              id="details"
              name="details"
              rows="4"
              value={formData.details}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              required
              placeholder="Enter Details about Job Post"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Post
          </button>
        </form>
      </div>
    </HomeLayout>
  );
}

export default AddJob;
