import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Tooltip,
  Fab,
  Zoom,
  Divider,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,FormControl,InputLabel,Select,MenuItem
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

function StudentHome() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openSubmit, setOpenSubmit] = useState(false);
  const [currentAssignment, setCurrentAssignment] = useState(null);
  const [answer, setAnswer] = useState("");
const [openCheck, setOpenCheck] = useState(false);
const [currentSubmission, setCurrentSubmission] = useState(null);
const [filterStatus, setFilterStatus] = useState("All"); // All, Submitted, Published, Completed
  const [filteredAssignments, setFilteredAssignments] = useState([]);

// Handle opening the submission dialog
const handleCheckSubmission = (assignment) => {
  const submission = assignment.submissions.find(
    (s) => s.studentEmail === studentEmail
  );
  setCurrentSubmission(submission);
  setOpenCheck(true);
};
  // Decode JWT to get email
  const decoded = token ? jwtDecode(token) : null;
  const studentEmail = decoded?.email;

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/assignments/published"
        );
        setAssignments(response.data.assignments);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching assignments:", error);
        setLoading(false);
      }
    };
    fetchAssignments();
  }, []);

     useEffect(() => {
    let filtered = assignments;

    if (filterStatus === "Submitted") {
      filtered = assignments.filter((assignment) =>
        assignment.submissions?.some((s) => s.studentEmail === studentEmail)
      );
    } else if (filterStatus === "Published" || filterStatus === "Completed") {
      filtered = assignments.filter((assignment) => assignment.status === filterStatus);
    }

    setFilteredAssignments(filtered);
  }, [filterStatus, assignments, studentEmail]);

  const handleOpenSubmit = (assignment) => {
    setCurrentAssignment(assignment);
    setAnswer("");
    setOpenSubmit(true);
  };

  // Function to open confirmation
const handleConfirmSubmit = () => {
  setOpenConfirm(true);
};

// Function to actually submit after confirmation
const handleSubmitAssignment = async () => {
  try {
    await axios.post(
      `http://localhost:8000/assignments/${currentAssignment._id}/submit`,
      { answer },
      config
    );
    alert("Assignment submitted successfully!");
    setOpenSubmit(false);

    // Refresh assignments
    const response = await axios.get(
      "http://localhost:8000/assignments/published"
    );
    setAssignments(response.data.assignments);
  } catch (error) {
    console.error("Error submitting assignment:", error);
    alert("Failed to submit assignment");
  }
};

  if (loading) return <p>Loading assignments...</p>;


  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      <AppBar
        position="static"
        elevation={4}
        sx={{
          background: "linear-gradient(90deg, #e9e4eeff 0%, #66bafeff 100%)",
          py: 1,
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box display="flex" alignItems="center" gap={1}>
            <img
              src="./Images/eduportallogo.png"
              alt="EduPortal Logo"
              style={{ height: 100 }}
            />
          </Box>
          <Box display="flex" alignItems="center" gap={2}>
            <Tooltip title="Logout" TransitionComponent={Zoom}>
              <Fab
                color="error"
                size="medium"
                onClick={handleLogout}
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
          Assignments
        </Typography>
      </Divider>

      <Box sx={{ px: 2, py: 2 }}>
      <FormControl sx={{ mb: 2, minWidth: 200 }}>
        <InputLabel>Status Filter</InputLabel>
        <Select
          value={filterStatus}
          label="Status Filter"
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Submitted">Submitted</MenuItem>
          <MenuItem value="Published">Published</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </Select>
      </FormControl>

     <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>Title</TableCell>
        <TableCell>Description</TableCell>
        <TableCell>Status</TableCell>
        <TableCell>Due Date</TableCell>
        <TableCell>Reviewed</TableCell>
        <TableCell>Action</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {filteredAssignments.map((assignment) => {
        // Find the current student's submission
        const submission = assignment.submissions?.find(
          (s) => s.studentEmail === studentEmail
        );

        const submited = !!submission;

        return (
          <TableRow key={assignment._id}>
            <TableCell>{assignment.title}</TableCell>
            <TableCell>{assignment.description || "-"}</TableCell>

            <TableCell
              sx={{
                color: submited
                  ? "blue"
                  : assignment.status === "Draft"
                  ? "gray"
                  : assignment.status === "Published"
                  ? "orange"
                  : assignment.status === "Completed"
                  ? "green"
                  : "black",
                fontWeight: "bold",
              }}
            >
              {submited ? "Submitted" : assignment.status}
            </TableCell>

            <TableCell>
              {assignment.dueDate
                ? new Date(assignment.dueDate).toLocaleDateString()
                : "-"}
            </TableCell>

            {/* New Column - Reviewed */}
            <TableCell>
              {submited ? (
                submission.reviewed ? (
                  <span style={{ color: "green", fontWeight: "bold" }}>Yes</span>
                ) : (
                  <span style={{ color: "orange", fontWeight: "bold" }}>No</span>
                )
              ) : (
                "-"
              )}
            </TableCell>

            <TableCell>
              {submited ? (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleCheckSubmission(assignment)}
                >
                  Check Submission
                </Button>
              ) : assignment.status === "Published" ? (
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleOpenSubmit(assignment)}
                >
                  Submit
                </Button>
              ) : null}
            </TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  </Table>
</TableContainer>

    </Box>

{/* Dialog for Submiting the Assignment */}
      <Dialog open={openSubmit} onClose={() => setOpenSubmit(false)} fullWidth>
        <DialogTitle style={{fontWeight:"bold"}}>Submit Assignment</DialogTitle>
        <DialogContent style={{padding:"5px"}}>
          <TextField
            label="Your Answer"
            fullWidth
            multiline
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubmit(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleConfirmSubmit}>Submit</Button>
        </DialogActions>
      </Dialog>

{/* Confirmation Dialog */}
<Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
  <DialogTitle style={{fontWeight:"bold"}}>Confirm Submission</DialogTitle> <Divider></Divider>
  <DialogContent>
    <Typography>
      Once submitted, the assignment cannot be changed or deleted. Are you sure you want to submit?
    </Typography>
  </DialogContent>
  <DialogActions>
    <Button color="error" onClick={() => setOpenConfirm(false)}>Cancel</Button>
    <Button
      variant="outlined"
      color="success"
      onClick={() => {
        handleSubmitAssignment();
        setOpenConfirm(false);
      }}
    >
      Confirm
    </Button>
  </DialogActions>
</Dialog>

      {/* Check Submission Dialog */}
<Dialog open={openCheck} onClose={() => setOpenCheck(false)} fullWidth>
  <DialogTitle style={{ fontWeight: "bold" }}>Submission Details</DialogTitle>
  <Divider />
  <DialogContent>
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell><strong>Student Name</strong></TableCell>
            <TableCell>{currentSubmission?.studentName || "-"}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><strong>Email</strong></TableCell>
            <TableCell>{currentSubmission?.studentEmail || "-"}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><strong>Submitted At</strong></TableCell>
            <TableCell>
              {currentSubmission?.submittedAt
                ? new Date(currentSubmission.submittedAt).toLocaleString()
                : "-"}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>

    <Divider sx={{ mt: 3 }}>Answer</Divider>

    <Paper sx={{ p: 2, mt: 1, backgroundColor: "#f4f4f4" }}>
      {currentSubmission?.answer || "-"}
    </Paper>
  </DialogContent>
  <DialogActions>
    <Button color="error" onClick={() => setOpenCheck(false)}>Close</Button>
  </DialogActions>
</Dialog>


    </Box>
  );
}

export default StudentHome;

