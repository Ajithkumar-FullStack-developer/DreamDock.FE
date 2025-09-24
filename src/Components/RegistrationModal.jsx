import { useState, useEffect } from "react";
import { Box, Typography, Modal, TextField, Button } from "@mui/material";
import Axios from "axios";

export default function RegistrationModal({ open, handleClose, modalType, onLogin }) {
  const [formState, setFormState] = useState({
    Username: "",
    Password: "",
    PhoneNo: "",
    Mailid: "",
    Address: "",
  });

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setFormState({
        Username: "",
        Password: "",
        PhoneNo: "",
        Mailid: "",
        Address: "",
      });
    }
  }, [open]);

  const handleSubmit = async () => {
    try {
      const url =
        modalType === "register"
          ? "http://localhost:4000/register"
          : "http://localhost:4000/login";

      const response = await Axios.post(url, formState);

      if (modalType === "login") {
        onLogin(formState, response.data.token);
      }

      alert(response.data.message);
      handleClose();
    } catch (error) {
      console.error(
        `${modalType === "register" ? "Sign Up" : "Sign In"} Error:`,
        error.response?.data || error
      );
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h4" textAlign="center">
          {modalType === "register" ? `Sign Up` : `Sign In`}
        </Typography>

        <TextField
          fullWidth
          label="Email ID"
          variant="standard"
          value={formState.Mailid}
          onChange={(e) => setFormState({ ...formState, Mailid: e.target.value })}
          margin="dense"
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="standard"
          value={formState.Password}
          onChange={(e) => setFormState({ ...formState, Password: e.target.value })}
          margin="dense"
        />

        {modalType === "register" && (
          <>
            <TextField
              fullWidth
              label="Username"
              variant="standard"
              value={formState.Username}
              onChange={(e) => setFormState({ ...formState, Username: e.target.value })}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Phone No"
              variant="standard"
              value={formState.PhoneNo}
              onChange={(e) => setFormState({ ...formState, PhoneNo: e.target.value })}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Address"
              variant="standard"
              value={formState.Address}
              onChange={(e) => setFormState({ ...formState, Address: e.target.value })}
              margin="dense"
            />
          </>
        )}

        <Box display="flex" justifyContent="center" mt={2}>
          <Button variant="contained" onClick={handleSubmit}>
            {modalType === "register" ? `Sign Up` : `Sign In`}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};
