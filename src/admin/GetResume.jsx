import axios from 'axios';
import React, { useEffect, useState } from 'react'
import HomeLayout from '../layout/HomeLayout';
import { CalendarDays, FileDown, FileText } from 'lucide-react';

function GetResume() {
    const [resume,setResume] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const fetchResume = async() => {
            try {
                const res = await axios.get('https://gdgoenkabettiah.com/gdapi/get_resume.php');
            if(res.data.success === true){
                setResume(res.data.resume);
                setLoading(false)
            }
            } catch (error) {
                console.log('Error fetching in resume',resume);
            }
            
        }

        fetchResume();
    },[]);

    // if(loading){
    //     return(
    //         <div>Loading..</div>
    //     )
    // }
  return (
     <HomeLayout>
      <section className="py-16 px-6 bg-gradient-to-b from-white mx-auto w-full to-blue-50 min-h-screen">
        <div className="max-w-full w-full">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Uploaded Resumes</h2>

          {resume.length === 0 ? (
            <p className="text-center text-gray-500">No resumes uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resume.map((file) => (
                <div key={file.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <FileText className="text-blue-600 w-6 h-6" />
                      <div>
                        <h4 className="font-semibold text-lg text-gray-800 truncate w-60">{file.original_name}</h4>
                        <p className="text-sm text-gray-500">Type: {file.file_type.toUpperCase()}</p>
                      </div>
                    </div>
                    <a
                      href={`https://gdgoenkabettiah.com/gdapi/uploads/${file.file_name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-sm text-blue-600 hover:underline"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download</span>
                    </a>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 pt-2 border-t">
                    <span>
                      Size: {(file.file_size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                    <span className="flex items-center space-x-1">
                      <CalendarDays className="w-4 h-4" />
                      <span>
                        {new Date(file.uploaded_at).toLocaleDateString('en-US', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </HomeLayout>
  )
}

export default GetResume;