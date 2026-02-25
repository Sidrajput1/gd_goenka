import axios from "axios";
import React, { useEffect, useState } from "react";
import Intro from "./Intro";
import { ArrowDownCircle } from "lucide-react";
import gdbuilding from '../assets/gdbuilding.webp';

function GetJob() {
  const [job, setJob] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(
          "https://gdgoenkabettiah.com/gdapi/get_jobpost.php"
        );
        if(res.data.success === true) {
          setJob(res.data.data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching notices:", error);
      }
    };

    fetchPost();
  }, []);

   const [resumeUpload,setResumeUpload] = useState(null);
  const [uploadMessage,setUploadMessage] = useState("");
  const [resumeName,setResumeName] = useState("");

 // const ref = useRef()

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file){
      setResumeUpload(file);
      setResumeName(file.name);
    }
  };

  const handleFileSubmit = async() => {
    if(!resumeUpload) return setResumeUpload("Please select a file first.");

    const formData = new FormData();
    formData.append("resumeupload",resumeUpload);

    try {
        const res = await fetch('https://gdgoenkabettiah.com/gdapi/resume.php',{
          method:"POST",
          body:formData,
          withCredentials:true,
        });

        const result = await res.text();
        setUploadMessage(result);
        setResumeName("");
    } catch (error) {
      setUploadMessage('Something went wrong, please try again');
      console.error(error);
    }
  }

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center text-red-400">
  //       Loading....
  //     </div>
  //   );
  // }
  return (
    
    <section className="py-16 bg-gradient-to-b from-blue-50 via-white to-blue-100 min-h-screen">
  <Intro facility="Career Opportunities at GD Goenka" imageUrl={gdbuilding} />

  <div className="max-w-6xl mx-auto px-6 py-10">
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-blue-100">
      <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-10">
        Explore Our Current Openings
      </h2>

      {job.length > 0 ? (
        <ul className="space-y-8 overflow-auto h-auto">
          {job.map((job) => (
            <li key={job.id} className="bg-blue-50 rounded-xl p-6 shadow-sm border border-blue-100 hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-blue-700 mb-2">
                {job.title}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                {job.details}
              </p>
              <p className="text-sm text-gray-500">
                Posted on: {new Date(job.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric"
                })}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">No job openings at the moment.</p>
      )}
    </div>
  </div>

  <div className="mt-20 max-w-2xl mx-auto text-center">
    <h3 className="text-3xl font-bold text-gray-800 mb-6">
      Want to Join Our School?
    </h3>
    <p className="text-gray-600 mb-10">
      If you don’t see a role that fits but believe you can contribute to our mission,
      feel free to send us your resume.
    </p>

    <div className="flex flex-col items-center space-y-6">
      <button
        className="inline-flex items-center bg-gradient-to-r from-rose-500 to-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition shadow-lg"
      >
        Send Us Your Resume
        <ArrowDownCircle className="w-6 h-6 ml-3 animate-bounce" />
      </button>

      {/* File Upload Box */}
      <label
        htmlFor="resumeupload"
        className="w-full max-w-md border-2 border-dashed border-rose-400 rounded-xl p-8 text-center cursor-pointer hover:bg-teal-50 transition"
      >
        <input
          id="resumeupload"
          name="resumeupload"
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileChange}
        />
        <p className="text-gray-700 font-medium">
          {resumeName || "Click or drag your resume here to upload"}
        </p>
        <p className="text-gray-500 text-sm mt-2">PDF, DOCX (Max 5MB)</p>
      </label>

      <button
        onClick={handleFileSubmit}
        className="bg-yellow-600 text-white px-8 py-3 rounded-full hover:bg-teal-700 transition font-semibold shadow"
      >
        Submit Resume
      </button>

      {uploadMessage && (
        <p className="text-center text-sm font-medium text-gray-700">
          {uploadMessage}
        </p>
      )}
    </div>
  </div>
</section>

  );
}

export default GetJob;
