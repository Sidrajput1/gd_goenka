import React, { useEffect, useState } from "react";
import Intro from "../components/Intro";
import axios from "axios";
import gdbuilding from '../assets/gdbuilding.webp';

function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  // const images = [
  //   "https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/509028081_703273642631448_8330899346814123034_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HoUpm-2SQIkQ7kNvwHNeBg1&_nc_oc=Adnvm6FNC4w6fKFozOjNKZLBBEY4v1HtCONsZ7XzVMhEgkOXAn3W4SDYrOUNdGyAdbSZJK6dVmhVN2Xndds4iHpE&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=9soVfJEQKN6BwjW56a1Ajg&oh=00_AfNZ6q6OYJQU1uVdJt2f1VQy4GFILjsCiy18coZJ7968wQ&oe=685C68F2",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/511084313_703272865964859_7139951921119113668_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=ULSg-s1ppK4Q7kNvwHbnGkc&_nc_oc=AdnlF-H_WHzlZz_swC6LnAyc1-FAH3-9XcZTpF5Snyezbo9F57bt-oCvQ9a-XgqbfoCSwV6cwFPLpbhMW4DchuaA&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=ORJVMoHCk-hmLIwpahdR_Q&oh=00_AfOuhPdOBS1VY1uHi1UBEA4nOLltrKsrQjvi18eN8hgZxA&oe=685C6065",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/509359070_703271775964968_5854677404351060683_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Q69AggqL1FcQ7kNvwH3T7uf&_nc_oc=AdnqJE7_Ws3tJlS-otqYkc7PX0-HRUspqt0zywXnbGoyhBW0Hjf-T8oRjLBoGQCHqTIdOBMtMazqXrKx52WnHOD3&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=Ft3ALjumM2lMtJJQQszDGg&oh=00_AfO8j1gnMIgwSqZ3NVDLOWtdJqpjfsVsj8SKfcy-uFasmw&oe=685C4D65",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/509440648_703271572631655_184951171453079057_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=3CVnAChHJSwQ7kNvwHwlLDG&_nc_oc=AdmwDFNoZzeDxMdybz40Cedy3iPtp_yaYDwy_4jYRqidpCE-jmtHsTHWqjVEvzZTc3EpGgznqZACfGE3E1zX2XCz&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=21ouTYzmegHlf8ykR3I-LQ&oh=00_AfMNB0abu1R0GwU6WkyrZ2DBEKdL1S94aoRxpS6sukQjdw&oe=685C78CB",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/494736501_682473351378144_1882710028142160577_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=cNH_l3ha_68Q7kNvwHCv5ea&_nc_oc=Adl5gfMdzSBxTZmFKH0usqnhEwTCyCQJRdoHQgL4baiA5acZskKku0_rNPHkE8_3BLob6hrB9x7iVFSehRT7FLDC&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=BPycSUMo0VUpVHxRLWpPXg&oh=00_AfOb16c6JT92_FKKJe8Q54sZ96OLI6n_KkSAbvJj7BMT5A&oe=685C4BB5",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499788049_682473271378152_7044222338258590279_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=em8kwcsukJUQ7kNvwHrQ619&_nc_oc=AdknX6IAsM47gix6dQbMryRGAPxD9ZC3Lm3JMCLFfZnAfRmQki_lgqxbQSaODojTIRRHT7180APZ3uv5vjkgInyh&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=KNvL0qcHPB81HUnSV3C46Q&oh=00_AfO12PWkNY_DN_5nl3km04-FkLorIvLq4cLnsEsoMOEK4w&oe=685C67C7",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499686589_682272248064921_4356697915380107026_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=7LSJQWpmiCUQ7kNvwEewZaP&_nc_oc=AdmUfvQKOTB2cXxnnN3kS5TwfYHw6vpWUlcD0nx8WVaceQJUeXUn3zULOT_TcumirFBPVwCRP3jz0qepPAH2uC6w&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=KIFpaJQ1YLTatlcXDipaQQ&oh=00_AfOgWyfJG8r2krC0zbDHLhsmsNjWib6LI12FPv8h9tl13g&oe=685C684B",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/500053580_682271798064966_6337567310421680305_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=mcAVXtCK1PMQ7kNvwHf2zkL&_nc_oc=Adm25d9y61TmnMyGs5KWwdoCuo6PigB229ban5pzTkEUuJ-HqBItHDyOJ6GClYVslPwP-u-g04O9JV9sPNWXje3v&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=9xBxoQhtmPsnTVcTj96tTA&oh=00_AfM3LQtoleKy0qFypVDIHC83BLqwtVzrXca4LROVxhPgAg&oe=685C5051",
  //   "https://scontent.fixr3-4.fna.fbcdn.net/v/t39.30808-6/495648445_681067908185355_1171230660684394031_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-TJrh98nSfEQ7kNvwFOwOmv&_nc_oc=AdnXmYgG7WptiwAo0m9uLSGMdiWtzwxpdrOx6Py3flTk652HtnKiqvoG0FRq97v8MISLrBoqcqo5PdwA8RCzCn6r&_nc_zt=23&_nc_ht=scontent.fixr3-4.fna&_nc_gid=Ibk-NXj1k35XadAb_C6D7w&oh=00_AfOlMW0MYkWu4pmEksD9O7xa73e4h5JTu-BgWJViuaDgeg&oe=685C70DE",
  //   "https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/495328705_681067951518684_5428609685435837316_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=si7r7xXNOw0Q7kNvwEWTacx&_nc_oc=AdktOUiYZH7mC6TluNu9J39YGdZF1RBhYI8T95vW8nk6Sy5CmgCbMwMOtV2hLhj4XFo08NnS2L-QRzp9kEm6LOSS&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=7ebkIr7grp-LgF2dfQ52Yg&oh=00_AfM1mqB851-9_o422Ivs4lRAQQscBjmOqrp0G0nPQezMYA&oe=685C74F7",
  //   "https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/499931432_682472258044920_6349635142332719610_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=TA459nhFxuoQ7kNvwG_tc7s&_nc_oc=Adk4Iuh7fYCiUCjZV3w4x5_NHutJWgZSZNnBGxS9vet6zh7mNBdH0HspOeHtzDPQyXiAgqQGdtUxOBb6N_lJe3Xp&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=4i7t7gbZm3PghZui9JKxOg&oh=00_AfMBl5pgzdy6NUPeylAL1MIu9HWyHZObnM1ZMP8ONhhgww&oe=685C7DA2",
  //   "https://scontent.fixr3-3.fna.fbcdn.net/v/t39.30808-6/499790774_682272004731612_7049746673588451794_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=r1z9WYEZ-HIQ7kNvwGdcA38&_nc_oc=AdnnvXq-xYntdO8tL7rPZRplYiAn9LdOCSyf2mcqXKrLhAe8ddvptjLGSUXbZsHULziPunLeaxOSmXiF6jKKnwod&_nc_zt=23&_nc_ht=scontent.fixr3-3.fna&_nc_gid=vcgIk2Of1dpdo29O8G2qrQ&oh=00_AfPZWrE6w5YbFpMymz4Zf3xdafxJ92PoD9qeX52WPzm2yA&oe=685C7601",
  //   "https://scontent.fixr3-1.fna.fbcdn.net/v/t39.30808-6/500065928_682271794731633_2572507774862400303_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=J3Dx3vDF2fwQ7kNvwEkkSYi&_nc_oc=AdlFJd05YdEsp0c2v1iZKj5T2AZsnrGq0P5g-vUz7IuzHROvGFJuPNpfxkwUUvNLFc5j5fVPG9wN_eN1xSR7bfuZ&_nc_zt=23&_nc_ht=scontent.fixr3-1.fna&_nc_gid=OIrs7F3H0UDnWf8F0wKgCA&oh=00_AfPkAadTMISoKji5SU1Ijzkg0laq5yJk5esQV0c8WGJsVw&oe=685C7DB5",
  //   "https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/495152801_681068354851977_3118624124297040959_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=P_KzqeH8ZmQQ7kNvwHsNx_7&_nc_oc=AdlF1D77fhSCGRLbRpT49xHMilgMK0t0FWT4p_fzYkGxVSjsIEfH1Db9Jz5DC4BxX5Ic4VvQURZon_ejY4yNbCVc&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=ISWELRsTASzF4gzPTDISHw&oh=00_AfMsxM0V-viz-nPkc-s-Jve1H2oyeILMjHp7WHpm0-iNKQ&oe=685C7162",
  // ];

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await axios.get(
          "https://gdgoenkabettiah.com/gdapi/get_image.php"
        );
        setPhotos(res.data.photos);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery data:", error);
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }
  return (
    <section className="py-8 bg-gradient-to-br from-blue-50 to-gray-50">
      <Intro
        facility="Gallery"
        imageUrl={gdbuilding}
      />
      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Photo Gallery</h2> */}
        {!photos || photos.length === 0 ? (
          <div className="text-center text-gray-500 py-20 text-lg">
            No photos found.
          </div>
        ) : (
          <div className="grid gird-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group overflow-hidden rounded-lg shadow-lg relative"
              >
                <img
                  src={`https://gdgoenkabettiah.com/gdapi/${photo.image_url.replace(
                    "./",
                    ""
                  )}`}
                  alt={photo.title}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    View Image
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* <div className="grid grid-cols-1 mt-8 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-lg shadow-lg relative"
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">
                  View Image
                </span>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}

export default GalleryPage;
