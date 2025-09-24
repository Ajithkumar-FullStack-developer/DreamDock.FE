import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import myImage from "../assets/DreamDock.png";
import RegistrationModal from "./RegistrationModal";
import Axios from "axios";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [modalType, setModalType] = useState("register");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Find Jobs", path: "/find-jobs" },
    { label: "Find Talent", path: "/find-talent" },
    { label: "Upload Job", path: "/upload-job" },
    { label: "About Us", path: "/about-us" },
  ];

  // ✅ Check token on page load (persist login state)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchUserProfile(token);
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await Axios.get("http://localhost:4000/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
      setIsLoggedIn(true);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      setIsLoggedIn(false);
      localStorage.removeItem("token"); // clear invalid/expired token
    }
  };

  const handleLogin = async (credentials) => {
    try {
      const response = await Axios.post("http://localhost:4000/login", credentials);
      const { token } = response.data;
      localStorage.setItem("token", token);
      setIsLoggedIn(true);
      fetchUserProfile(token); // fetch user immediately after login
      setRegistrationModalOpen(false);
    } catch (error) {
      console.error("Login failed:", error.response?.data?.message || error);
      alert(error.response?.data?.message || "Login failed!");
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUser(null);
  };

  const toggleDrawer = (open) => () => {
    setMobileOpen(open);
  };

  const handleMenuClick = (type) => {
    setRegistrationModalOpen(true);
    setModalType(type);
  };

  const drawer = (
    <List sx={{ width: 250 }}>
      <ListItem button onClick={() => setMobileOpen(false)}>
        <img
          src={myImage}
          alt="Logo"
          style={{ width: "40px", height: "40px", borderRadius: "50%" }}
        />
      </ListItem>

      {menuItems.map(({ label, path }) => (
        <ListItem
          button
          key={label}
          component={Link}
          to={path}
          onClick={() => setMobileOpen(false)}
        >
          <ListItemText primary={label} />
        </ListItem>
      ))}

      {isLoggedIn ? (
        <ListItem button onClick={handleSignOut}>
          <ListItemText primary="Sign Out" />
        </ListItem>
      ) : (
        <>
          <ListItem button onClick={() => handleMenuClick("login")}>
            <ListItemText primary="Sign In" />
          </ListItem>
          <ListItem button onClick={() => handleMenuClick("register")}>
            <ListItemText primary="Sign Up" />
          </ListItem>
        </>
      )}
    </List>
  );

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "black", color: "white" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Mobile Menu Icon */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer(true)}
            sx={{ display: { xs: "block", sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <img
            src={myImage}
            alt="DreamDock Logo"
            style={{ width: "100px", height: "60px", borderRadius: "20%" }}
          />

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 2 }}>
            {menuItems.map(({ label, path }) => (
              <Button key={label} color="inherit" component={Link} to={path}>
                {label}
              </Button>
            ))}
          </Box>

          {/* Desktop Authentication Buttons */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 2, alignItems: "center" }}>
  {isLoggedIn && user ? (
    <>
      <span style={{ fontWeight: "bold", color: "white" }}>
        Welcome, {user.Username || user.Mailid}
      </span>
      <Button
        variant="contained"
        color="primary"
        sx={{ borderRadius: "20px" }}
        onClick={handleSignOut}
      >
        Sign Out
      </Button>
    </>
  ) : (
    <>
      <Button
        variant="contained"
        color="primary"
        sx={{ borderRadius: "20px" }}
        onClick={() => handleMenuClick("login")}
      >
        Sign In
      </Button>
      <Button
        variant="contained"
        color="success"
        sx={{ borderRadius: "20px" }}
        onClick={() => handleMenuClick("register")}
      >
        Sign Up
      </Button>
    </>
  )}
</Box>

        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={mobileOpen} onClose={toggleDrawer(false)}>
        {drawer}
      </Drawer>

      {/* Registration Modal */}
      <RegistrationModal
        open={registrationModalOpen}
        handleClose={() => setRegistrationModalOpen(false)}
        modalType={modalType}
        onLogin={handleLogin}
      />
    </>
  );
};

export default Navbar;
