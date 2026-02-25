import React, { useState } from "react";
import HomeLayout from "../layout/HomeLayout";
import axios from "axios";

function AddNotice() {
  const [formData, setFormData] = useState({
    title: "",
    details: "",
    date: "",
    category: "academic",
    priority: "medium",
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
        "https://gdgoenkabettiah.com/gdapi/uploadnotice.php",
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
        date: "",
        category: "academic",
        priority: "medium",
      });
      // setFormData({ title: '', details: '' });
      alert("Notice Created Successfully");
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
            Add Notice
          </h2>
          <div className="mb-4">
            <label
              htmlFor="title"
              className="block text-gray-700 font-bold mb-2"
            >
              Notice Title:
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="Enter notice"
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
              placeholder="Enter Details about notice"
            />
          </div>
          <div className=" mb-4 ">
            <label htmlFor="date">Pick Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              required
              placeholder="Enter Date"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="category"
              className="block text-gray-700 font-bold mb-2"
            >
              Category
            </label>
            <select
              name="category"
              id="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              required
            >
              <option value="facility">Facility</option>
              <option value="academic">Academic</option>
              <option value="holiday">Holiday</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="mb-6">
            <label
              htmlFor="priority"
              className="block text-gray-700 font-bold mb-2"
            >
              Priority:
            </label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded"
              required
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Create Notice
          </button>
        </form>
      </div>
    </HomeLayout>
  );
}

export default AddNotice;
