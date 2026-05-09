import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { testServerAPI } from "../../services/TestService";
function Navbar() {

  const handleTestServer = async () => {

    try {

      const data = await testServerAPI();
      console.log("API Response:", data);
      toast.success(data.message);

    } catch (error) {
      console.log("API Error:", error);
      toast.error("Server Not Connected");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <AppBar position="static" elevation={2}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            paddingX: 3,
          }}
        >

          {/* Logo */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
            }}
          >
            Project AI Assistant
          </Typography>

          {/* Right Side */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >

            <Button
              variant="outlined"
              color="inherit"
              onClick={handleTestServer}
            >
              Test Server
            </Button>

            <IconButton color="inherit">
              <Avatar>A</Avatar>
            </IconButton>

          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}

export default Navbar;