import React from "react";
import "./App.css";
import CssBaseline from '@mui/material/CssBaseline';
import { Grid2 } from "@mui/material";
import { Route, Routes, Router } from "react-router-dom";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import ApplyJob from "./Pages/ApplyJob";
import Applications from "./Pages/Applications";
import FindTalent from "./Pages/FindTalent";
import UploadJob from "./Pages/UploadJob";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <CssBaseline />
      <Grid2>
      <Navbar />
      <Grid2 sx={{ 
      background: "linear-gradient(135deg, #f3e5f5, #e1bee7)",
      color: "#4a148c", }}>
         <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply-job/:jobId" element={<ApplyJob />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/Applications" element={<Applications />} />
          <Route path="/find-talent" element={<FindTalent />} />
          <Route path="/upload-job" element={<UploadJob />} />
        </Routes>
        </Grid2>
        <Footer />
      </Grid2>
    </>

  );
}

export default App;
