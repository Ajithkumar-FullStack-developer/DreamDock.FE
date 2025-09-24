import React from "react";
import { Typography, Box, Paper } from "@mui/material";

const Aboutus = () => {
  return (
    <Box sx={{ paddingBottom: 4 }}>
      {/* Background & Styling */}
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          borderRadius: 2,
          background: "linear-gradient(135deg, #f3e5f5, #e1bee7)",
          color: "#4a148c",
        }}
      >
        {/* Title */}
        <Box textAlign="center" mb={3}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ color: "#6a1b9a" }}>
            About Us
          </Typography>
        </Box>

        {/* Introduction */}
        <Typography variant="body1" paragraph sx={{ color: "#4a148c", fontSize: "1.1rem" }}>
          Welcome to <strong>DreamDock</strong>—your gateway to career success! Whether you're a **job seeker** 
          looking for the perfect role or an **employer** searching for top talent, we've got you covered.  
        </Typography>

        <Typography variant="body1" paragraph sx={{ color: "#4a148c", fontSize: "1.1rem" }}>
          At **DreamDock**, we believe in empowering professionals with the right opportunities and helping 
          companies find the perfect match for their teams. Our goal is simple: **to make job searching and hiring effortless.**
        </Typography>

        {/* Mission */}
        <Box mt={3} mb={2} textAlign="center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#8e24aa" }}>
            🌟 Our Mission
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          Our mission is to **bridge the gap** between job seekers and employers by providing a **seamless, efficient, and transparent** 
          hiring process. Whether you are a **fresher** starting your career or an **experienced professional** looking for your next challenge, 
          we are here to help you achieve your goals.
        </Typography>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          **For Employers**, we provide access to a **large pool of talented professionals**, along with innovative hiring tools to make 
          recruitment simple and effective.
        </Typography>

        {/* Features */}
        <Box mt={3} mb={2} textAlign="center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#8e24aa" }}>
            🚀 Why Choose DreamDock?
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          ✅ **Smart Job Matching** – Get **personalized job recommendations** based on your skills and experience. 
          ✅ **Real-Time Tracking** – Keep track of job applications and interview schedules effortlessly.  
          ✅ **Seamless Hiring Process** – Companies can easily post jobs, shortlist candidates, and conduct interviews.  
          ✅ **Diverse Opportunities** – From **remote jobs** to **full-time positions**, find roles that suit you best.  
          ✅ **Career Growth Resources** – Get access to resume-building tools, interview tips, and career guidance.  
        </Typography>

        {/* How It Works */}
        <Box mt={3} mb={2} textAlign="center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#8e24aa" }}>
            🔍 How It Works
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          🏆 **For Job Seekers:**  
          - Create a **professional profile** showcasing your skills and experience.  
          - Use **advanced search filters** to find jobs tailored to your expertise.  
          - Apply directly through our platform and track your application status.  

          🎯 **For Employers:**  
          - Post job openings with detailed requirements.  
          - **Find top talent** using our AI-driven **candidate-matching** system.  
          - Schedule and conduct interviews effortlessly.  
        </Typography>

        {/* Testimonials */}
        <Box mt={3} mb={2} textAlign="center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#8e24aa" }}>
            💬 What People Say
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          **“DreamDock helped me find my dream job within a week! The job recommendations were spot on.”**  
          – <i>Priya Sharma, Software Developer</i>  
        </Typography>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          **“As a recruiter, DreamDock made hiring 10x easier. I found the perfect candidate in just 3 days!”**  
          – <i>Rahul Mehta, HR Manager</i>  
        </Typography>

        {/* Call to Action */}
        <Box mt={4} mb={2} textAlign="center">
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#8e24aa" }}>
            📢 Join Us Today!
          </Typography>
        </Box>

        <Typography variant="body1" paragraph sx={{ fontSize: "1.1rem" }}>
          Whether you are looking for a **new job** or searching for the **right talent**, **DreamDock** is here for you.  
          Sign up today and take your career or company to the **next level**!
        </Typography>
      </Paper>
    </Box>
  ) ;
};

export default Aboutus;
