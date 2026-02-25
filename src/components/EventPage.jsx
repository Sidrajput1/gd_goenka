import React from "react";
import YtVideos from "./YtVideos";

function EventPage() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden mb-16 mt-4">
          {/* Diagonal background shape */}
          <div className="absolute inset-0 -skew-y-1 bg-rose-800 z-0"></div>

          <div className="relative text-center p-8 rounded-xl z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
              School{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 font-cursive">
                Events
                {/* Animated underline */}
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-gradient-to-r from-blue-600 to-teal-600 animate-underline"></span>
              </span>
            </h2>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Get an inside look at life at Our school through our
              collection of videos
            </p>
          </div>
        </div>

        <YtVideos />
      </div>
    </section>
  );
}

export default EventPage;
