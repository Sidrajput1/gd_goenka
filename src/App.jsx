import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Router, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Mpd from "./components/Mpd";
import HomePage from "./HomePage";
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar";
import Curriculum from "./academics/Curriculum";
import Footer from "./components/Footer";
import EventPage from "./components/EventPage";
import Sports from "./facility/Sports";
import GalleryPage from "./academics/GalleryPage";
import Labs from "./facility/Labs";
import SmartClass from "./facility/SmartClass";
import ArtRoom from "./facility/ArtRoom";
import Contact from "./components/Contact";
import Library from "./facility/Library";
import MusicRoom from "./facility/MusicRoom";
import TopBar from "./components/TopBar";
import ChairPerson from "./academics/ChairPerson";
import ScrollToTop from "./components/ScrollToTop";
import OurStory from "./academics/OurStory";
import Login from "./admin/Login";
import Dash from "./admin/Dash";
import UploadPic from "./admin/UploadPic";
import UploadResult from "./admin/UploadResult";
import AddFaculty from "./admin/AddFaculty";
import AddNotice from "./admin/AddNotice";
import Results from "./academics/Results";
import Faculty from "./academics/Faculty";
import DelNotice from "./admin/DelNotice";
import AddJob from "./admin/AddJob";
import GetJob from "./components/GetJob";
import GetResume from "./admin/GetResume";
import MarqueeNotice from "./components/MarqueeNotice";
import DelPost from "./admin/DelPost";
import AddTest from "./admin/AddTest";
import GetTest from "./components/GetTest";
import AddPop from "./admin/AddPop";
import NoticesEvents from "./academics/NoticesEvents";

function App() {
  const location = useLocation();
  const hideNav = location.pathname.startsWith("/dashboard");

  return (
    <>
      {/* <Header/> */}

      <TopBar />
      <MarqueeNotice />
      {!hideNav && <Navbar />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/mandatory-public-disclosure" element={<Mpd />}></Route>
        <Route path="/curriculum" element={<Curriculum />}></Route>
        <Route path="/events" element={<EventPage />}></Route>
        <Route path="/sports" element={<Sports />}></Route>
        <Route path="/labs" element={<Labs />}></Route>
        <Route path="/smart-class" element={<SmartClass />}></Route>
        <Route path="/art-room" element={<ArtRoom />}></Route>
        <Route path="/school-gallery" element={<GalleryPage />}></Route>
        <Route path="/library" element={<Library />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/music&aerobic" element={<MusicRoom />}></Route>
        <Route path="/principal" element={<ChairPerson />}></Route>
        <Route path="/about-us" element={<OurStory />}></Route>
        <Route path="/career" element={<GetJob />}></Route>
        <Route path="/notices" element={<NoticesEvents/>}></Route>
        <Route path="/parents-testimonial" element={<GetTest/>}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/dashboard" element={<Dash />}></Route>
        <Route path="/dashboard/uploadimage" element={<UploadPic />}></Route>
        <Route path="/dashboard/add-result" element={<UploadResult />}></Route>
        <Route path="/dashboard/add-faculty" element={<AddFaculty />}></Route>
        <Route path="/dashboard/add-notice" element={<AddNotice />}></Route>
        <Route path="/results" element={<Results />}></Route>
        <Route path="/faculty" element={<Faculty />}></Route>
        <Route path="/dashboard/deletenotice" element={<DelNotice />}></Route>
        <Route path="/dashboard/deletePost" element={<DelPost />}></Route>
        <Route path="/dashboard/add-job" element={<AddJob />}></Route>

        <Route path="/dashboard/get-resume" element={<GetResume />}></Route>
        <Route path="/dashboard/addparent-testimonial" element={<AddTest/>}></Route>
        <Route path="/dashboard/add-popup" element={<AddPop/>}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
