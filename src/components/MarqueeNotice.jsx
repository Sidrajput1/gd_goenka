import axios from "axios";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

function MarqueeNotice() {
  const [latestNotice, setLatestNotice] = useState(null);
  useEffect(() => {
    axios
      .get("https://gdgoenkabettiah.com/gdapi/get_notices.php")
      .then((response) => {
        // Extract the latest notice from the response data
        const notices = response.data.data;
        if (notices.length > 0) {
          const latest = notices[notices.length - 1];
          setLatestNotice(latest);
        }
      })
      .catch((error) => {
        console.error("Error fetching notices:", error);
      });
  }, []);

  return (
    <div>
      <div className="w-full bg-gray-100 text-center py-0">
        <Marquee
          pauseOnHover={true}
          className="text-red-800 font-bold text-md z-50 px-3 py-0"
        >
          <br />
          {latestNotice
            ? `Notice: ${latestNotice.details}`
            : "CBSE Registration Number is SS-00569-2627"}
        </Marquee>
      </div>
    </div>
  );
}

export default MarqueeNotice;
