import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Avatar,
  Tooltip,
  Fade,
  Zoom,
  Fab,Snackbar, Alert,Card,CardHeader,CardContent,
  Divider
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminHome() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    password: "",
  });
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("All");

  const navigate = useNavigate();
  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
const [snackbar, setSnackbar] = useState({
  open: false,
  message: "",
  severity: "success", 
});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

// Function to add an user
const handleSubmit = async () => {
  try {
    const response = await axios.post("http://localhost:8000/addNewUser", formData);
    console.log("User added:", response.data);

    setSnackbar({
      open: true,
      message: "User Added Successfully!",
      severity: "success",
    });

    setOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      designation: "",
      password: "",
    });
  } catch (err) {
    console.error(err.response?.data || err.message);

    setSnackbar({
      open: true,
      message: err.response?.data?.message || "Error adding user",
      severity: "error",
    });
  }
};

// Function to get all users 
const fetchAllUsers = async () => {
  try {
    const response = await axios.get("http://localhost:8000/getAllUsers");
    // console.log("All users:", response.data.users);
    setUsers(response.data.users);
    
    
  } catch (err) {
    console.error(err.response?.data || err.message);
    
  }
};

useEffect(()=>{
    fetchAllUsers();
})

const handleLogout = () => {
  // Clear any saved auth data (token, user info, etc.)
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  // Optionally reset context if you're using one
  // setAuth({ token: null, role: null });

  // Redirect to login page
  navigate("/");
};


  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <AppBar
        position="static"
        elevation={4}
        sx={{
          background: "linear-gradient(90deg, #e9e4eeff 0%, #66bafeff 100%)",
          py: 1,
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left Section */}
          <Box display="flex" alignItems="center" gap={1}>
  {/* <SchoolIcon sx={{ fontSize: 35, color: "white" }} /> */}
  <img 
    src="./Images/eduportallogo.png" 
    alt="EduPortal Logo"
    style={{ height: 100 }} 
  />
</Box>


          {/* Right Section */}
          <Box display="flex" alignItems="center" gap={2}>
  {/* ➕ Add User Button */}
  <Tooltip title="Add New User" TransitionComponent={Zoom}>
    <Fab
      color="secondary"
      size="medium"
      onClick={handleClickOpen}
      sx={{
        background: "linear-gradient(135deg, #94f685ff, #113c05ff)",
        "&:hover": {
          background: "linear-gradient(135deg, #113c05ff, #94f685ff )",
        },
      }}
    >
      <AddIcon />
    </Fab>
  </Tooltip>

  {/* 🚪 Logout Button */}
  <Tooltip title="Logout" TransitionComponent={Zoom}>
    <Fab
      color="error"
      size="medium"
      onClick={() => handleLogout()}
      sx={{
        background: "linear-gradient(135deg, #f44336, #b71c1c)",
        "&:hover": {
          background: "linear-gradient(135deg, #b71c1c, #f44336)",
        },
      }}
    >
      <LogoutIcon />
    </Fab>
  </Tooltip>
</Box>

        </Toolbar>
      </AppBar>
<Divider
        sx={{
          my: 3,
          borderBottomWidth: 2,
          borderColor: "#1976d2",
          textAlign: "center",
          position: "relative",
          "&::before, &::after": {
            content: '""',
            flex: 1,
            borderBottom: "2px solid #1976d2",
            margin: "auto",
          },
        }}
      >
        <Typography
          component="span"
          sx={{
            px: 2,
            backgroundColor: "#f7f9fc",
            color: "#1976d2",
            fontWeight: "bold",
          }}
        >
         Welcome To Admin Dashboard
        </Typography>
      </Divider>

<Snackbar
  open={snackbar.open}
  autoHideDuration={4000}
  onClose={() => setSnackbar({ ...snackbar, open: false })}
  anchorOrigin={{ vertical: "top", horizontal: "center" }}
>
  <Alert
    onClose={() => setSnackbar({ ...snackbar, open: false })}
    severity={snackbar.severity}
    sx={{ width: "100%" }}
  >
    {snackbar.message}
  </Alert>
</Snackbar>
{/* Filter Dropdown */}
<Box sx={{ mb: 3, px: 2, maxWidth: 200 }}>
  <TextField
    select
    label="Filter by Role"
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    fullWidth
    size="small"
  >
    <MenuItem value="All">All</MenuItem>
    <MenuItem value="Admin">Admin</MenuItem>
    <MenuItem value="Teacher">Teacher</MenuItem>
    <MenuItem value="Student">Student</MenuItem>
  </TextField>
</Box>
 <Divider
        sx={{
          my: 3,
          borderBottomWidth: 2,
          borderColor: "#6c7d5fff",
          textAlign: "center",
          position: "relative",
          "&::before, &::after": {
            content: '""',
            flex: 1,
            borderBottom: "2px solid #6c7d5fff",
            margin: "auto",
          },
        }}
      >
        <Typography
          component="span"
          sx={{
            px: 2,
            backgroundColor: "#f7f9fc",
            color: "#6c7d5fff",
            fontWeight: "bold",
          }}
        >
          {filter} Users
        </Typography>
      </Divider>




<Box
  sx={{
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    mt: 3,
    px: 2,
    justifyContent: "flex-start",
  }}
>
  {users
    .filter((user) => filter === "All" || user.designation === filter)
    .map((user) => (
      <Card
        key={user._id}
        sx={{
          flex: "1 1 calc(25% - 16px)", // 4 cards per row
          minWidth: 250,
          maxWidth: 300,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: "#1976d2" }}>
              {user.name.charAt(0).toUpperCase()}
            </Avatar>
          }
          title={user.name}
          subheader={user.designation}
        />
        <CardContent>
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "1fr 2fr", 
      rowGap: 1,
      columnGap: 1,
      fontSize: "0.9rem",
      color: "text.secondary",
    }}
  >
    <Typography>Email:</Typography>
    <Typography color="text.primary">{user.email}</Typography>

    <Typography>Phone:</Typography>
    <Typography color="text.primary">{user.phone || "-"}</Typography>
  </Box>
</CardContent>

      </Card>
    ))}
</Box>


      {/* 💬 Add User Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        TransitionComponent={Zoom}
        PaperProps={{
          sx: { borderRadius: 3, p: 1, minWidth: 400 },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            fontSize: "1.5rem",
            color: "#1976d2",
          }}
        >
          Add New User
        </DialogTitle>

        <DialogContent>
          <Box
            component="form"
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <TextField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              select
              label="Designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              fullWidth
              required
            >
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Teacher">Teacher</MenuItem>
              <MenuItem value="Student">Student</MenuItem>
            </TextField>
            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            onClick={handleClose}
            color="error"
            variant="outlined"
            sx={{ borderRadius: 2, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            color="primary"
            variant="contained"
            sx={{
              borderRadius: 2,
              textTransform: "none",
              background: "linear-gradient(90deg, #1976d2, #42a5f5)",
            }}
          >
            Add User
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default AdminHome;
