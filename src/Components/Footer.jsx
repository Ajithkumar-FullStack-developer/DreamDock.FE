import React from "react";
import { Box, Typography } from "@mui/material";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        padding: "1rem 0",
        backgroundColor: "#f8f8f8",
        color: "#555",
        borderTop: "1px solid #ddd",
        marginTop: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: "1200px",
          margin: "0 auto",
          px: 2,
        }}
      >
        <Typography variant="body2" textAlign="center" sx={{ flex: 1 }}>
          &copy; {new Date().getFullYear()} DreamDock. All rights reserved.
        </Typography>
        <Box sx={{ display: "flex", gap: "15px" }}>
          <img src={assets.facebook_icon} alt="Facebook" />
          <img src={assets.twitter_icon} alt="Twitter" />
          <img src={assets.instagram_icon} alt="Instagram" />
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
