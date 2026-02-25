import axios from "axios";
import React, { useEffect, useState } from "react";
import Intro from "../components/Intro";

function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.get(
          "https://gdgoenkabettiah.com/gdapi/get_toppers.php"
        );

        setResults(res.data.photos);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery data:", error);
        setLoading(false);
      }
    };

    fetchResult();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader">loading</div>
      </div>
    );
  }

  
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-gray-50">
      <Intro
        facility="Results"
        imageUrl="https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/509440648_703271572631655_184951171453079057_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=3CVnAChHJSwQ7kNvwHwlLDG&_nc_oc=AdmwDFNoZzeDxMdybz40Cedy3iPtp_yaYDwy_4jYRqidpCE-jmtHsTHWqjVEvzZTc3EpGgznqZACfGE3E1zX2XCz&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=FsGy8zYaowOz6uVdGEHgTg&oh=00_AfOqJajktcwIua-BPszfkz1ADzF6NF9-wctBbw5yzj743w&oe=685C78CB"
      />
       <h1 className="text-4xl text-center md:text-5xl font-extrabold text-gray-800 mb-8">
            Meet Our <span className="bg-gradient-to-r from-pink-500 to-blue-600 text-transparent bg-clip-text">Toppers</span>
          </h1>

     <div className="max-w-7xl mx-auto px-4">
    {(!results || results.length === 0) ? (
      <div className="text-center text-gray-500 py-20 text-lg">
        No student results found.
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <div
            key={index}
            className="group w-80 overflow-hidden rounded-lg shadow-lg relative"
          >
            <div className="relative h-56">
              <img
                src={`https://gdgoenkabettiah.com/gdapi/${result.image_url.replace("./", "")}`}
                alt={result.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-300" />
            </div>
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold text-gray-800">{result.name}</h2>
              <span className="text-sm text-gray-800 mt-1">Class: {result.std}</span>
              <span className="text-2xl font-bold text-teal-600 mt-2 block">{result.marks}</span>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
    </section>
  );
}

export default Results;
