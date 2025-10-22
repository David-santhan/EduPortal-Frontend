// src/Components/Login.js
import React, { useState, useContext } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff, Login as LoginIcon, School } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent form reload
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/login", { email, password });

      const { token, role, name } = res.data;

      // Save to context & localStorage
      setAuth({ token, role, name });
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("name", name);

      // Navigate based on role
      if (role === "Admin") navigate("/adminHome");
      else if (role === "Teacher") navigate("/teacherHome");
      else navigate("/studentHome");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 5,
          width: 380,
          borderRadius: 4,
          textAlign: "center",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
        }}
      >
        <Box display="flex" justifyContent="center" alignItems="center" gap={1} mb={2}>
          <School sx={{ fontSize: 40, color: "#1976d2" }} />
          <Typography variant="h4" fontWeight={700} color="primary">
            EduPortal
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Sign in to your account
        </Typography>

        <form onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            endIcon={<LoginIcon />}
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.2,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: "bold",
              fontSize: "16px",
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#1256a0" },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <Typography variant="caption" display="block" sx={{ mt: 3, color: "gray" }}>
          © {new Date().getFullYear()} EduPortal | All rights reserved
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
