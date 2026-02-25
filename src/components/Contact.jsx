import React, { useState } from "react";
import Intro from "./Intro";
import "./contact.css";
import gdbuilding from "../assets/gdbuilding.webp";
import { Mail } from "lucide-react";
import { FaFacebook, FaGoogle, FaInstagram, FaTwitter } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "https://gdgoenkabettiah.com/gdapi/receive_mail.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      if (result.success) {
        alert("Message Sent");
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="py-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <Intro facility="Contact" imageUrl={gdbuilding} />
      <div class="contact_us_green">
        <div className="responsive-container-block big-container">
          <div className="responsive-container-block container">
            <div
              className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-7 wk-ipadp-10 line"
              id="i69b-2"
            >
              <form onSubmit={handleSubmit} className="form-box">
                <div className="container-block form-wrapper">
                  <div className="head-text-box">
                    <p className="text-blk contactus-head">Contact us</p>
                    <p className="text-blk contactus-subhead">
                      Feel free to reach out to us with any questions or
                      concerns. We are here to help you with all your queries
                      and provide the best support possible.
                    </p>
                  </div>
                  <div className="responsive-container-block">
                    <div
                      className="responsive-cell-block wk-ipadp-6 wk-tab-12 wk-mobile-12 wk-desk-6"
                      id="i10mt-6"
                    >
                      <p className="text-blk input-title">FIRST NAME</p>
                      <input
                        className="input"
                        id="ijowk-6"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                      <p className="text-blk input-title">LAST NAME</p>
                      <input
                        className="input"
                        id="indfi-4"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                      <p className="text-blk input-title">EMAIL</p>
                      <input
                        className="input"
                        id="ipmgh-6"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                      <p className="text-blk input-title">PHONE NUMBER</p>
                      <input
                        className="input"
                        id="imgis-5"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div
                      className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                      id="i634i-6"
                    >
                      <p className="text-blk input-title">
                        Need help with or have a query?
                      </p>
                      <textarea
                        className="textinput"
                        id="i5vyy-6"
                        placeholder="Please enter query..."
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>
                  </div>
                  <div className="btn-wrapper">
                    <button type="submit" className="submit-btn">
                      Submit
                    </button>
                  </div>
                </div>
               {/* <span className="text-red-500">
  The contact form is temporarily unavailable due to a technical issue. Please do not submit messages here at this time.
</span> */}

              </form>
            </div>
            <div
              className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-5 wk-ipadp-10"
              id="ifgi"
            >
              <div className="container-box">
                <div className="text-content">
                  <p className="text-blk contactus-head">Contact us</p>
                  <p className="text-blk contactus-subhead">
                    Feel free to reach out to us with any questions or concerns.
                    We are here to help you with all your queries and provide
                    the best support possible.
                  </p>
                </div>
                <div className="workik-contact-bigbox">
                  <div className="workik-contact-box">
                    <div className="phone text-box">
                      <img
                        className="contact-svg"
                        src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/ET21.jpg"
                      />
                      <p className="contact-text">+9162664444</p>
                    </div>
                    <div className="address text-box1 ">
                      <div>
                        <a
                          href="https://sso.godaddy.com/login?app=email&realm=pass"
                          target="_blank"
                        >
                          {/* <img
                          className="contact-svg"
                          src="https://img.freepik.com/free-psd/phone-icon-design_23-2151311652.jpg?semt=ais_hybrid&w=740"
                        /> */}
                          <span>
                            <Mail className="contact-svg text-blue-500 hover:text-blue-800 cursor-pointer " />
                          </span>
                        </a>
                      </div>
                      <div className="flex flex-col gap-2 font-bold cursor-pointer">
                        <a
                          href="info@gdgoenkabettiah.com"
                          type="mail"
                          target="_blank"
                        >
                          <p className=" text-red-800">
                            info@gdgoenkabettiah.com
                          </p>
                        </a>

                        <p className="text-green-600 cursor-pointer">
                          director@gdgoenkabettiah.com
                        </p>
                        <p className="text-orange-700">
                          principal@gdgoenkabettiah.com
                        </p>
                      </div>
                    </div>
                    <div className="mail text-box">
                      <img
                        className="contact-svg"
                        src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/ET23.jpg"
                      />
                      <p className="contact-text">
                        Lalgarh ,Bettiah, West Champaran, Bihar 845438
                      </p>
                    </div>
                  </div>
                  <div className="social-media-links">
                    <a href="https://share.google/nsJhUpfjwOVnQcYDx">
                      <FaGoogle
                        className="social-svg"
                       
                      />
                    </a>
                    <a href="https://x.com/GBettiah60877">
                      <FaTwitter
                        className="social-svg"
                        
                        
                      />
                    </a>
                    <a href="https://www.instagram.com/gdgoenkapublicschoolbettiah/">
                      <FaInstagram
                        className="social-svg"
                       
                       
                      />
                    </a>
                    <a
                      href="https://www.facebook.com/p/GD-Goenka-Public-School-Bettiah-100088464554549/"
                      target="_blank"
                    >
                      <FaFacebook
                        className="social-svg"
                      
                        
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
