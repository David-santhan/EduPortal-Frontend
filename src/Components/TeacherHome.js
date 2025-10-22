import React, { useState,useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Tooltip,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
  Typography,Divider,Card,CardContent,CardHeader,IconButton,Table,TableCell,TableHead,TableRow,TableBody
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import { Zoom } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import EditIcon from "@mui/icons-material/Edit";

function TeacherHome() {
  const [open, setOpen] = useState(false);
    const [fetchedAssignments, setFetchedAssignments] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [openEdit, setOpenEdit] = useState(false);
  const [publishDialogOpen, setPublishDialogOpen] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentSubmissions, setCurrentSubmissions] = useState([]);
  const [currentAssignmentId,setCurrentAssignmentId]=useState('');
 const handleViewSubmissions = (submissions, assignmentId) => {
  setCurrentAssignmentId(assignmentId);
  setCurrentSubmissions(submissions);
  setOpenDialog(true);
};

const [publishId, setPublishId] = useState(null);
  const [currentAssignment, setCurrentAssignment] = useState({
    _id: "",
    title: "",
    description: "",
    dueDate: "",
  });
  const [assignment, setAssignment] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "Draft",
  });

  const navigate = useNavigate();

  // Open/Close Dialog
  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Input change
  const handleChange = (e) => {
    setAssignment({ ...assignment, [e.target.name]: e.target.value });
  };

  // Submit Assignment
const handleSubmit = async () => {
  try {
    console.log("New Assignment:", assignment);

    // Send data to backend
    const response = await axios.post("http://localhost:8000/assignments", {
      title: assignment.title,
      description: assignment.description,
      dueDate: assignment.dueDate,
    });

    if (response.status === 201) {
      alert("Assignment added successfully!");
      
      // Reset form
      setAssignment({
        title: "",
        description: "",
        dueDate: "",
        status: "Draft",
      });
      setOpen(false);
      fetchAssignments();
    }
  } catch (error) {
    console.error("Error adding assignment:", error);
    alert(error.response?.data?.message || "Failed to add assignment");
  }
};
  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const fetchAssignments = async () => {
      try {
        const response = await axios.get("http://localhost:8000/assignments");
        setFetchedAssignments(response.data.assignments);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching assignments:", error);
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchAssignments();
  }, []);

  if (loading) return <p>Loading assignments...</p>;

  const handleEditClick = (assignment) => {
    setCurrentAssignment({
      _id: assignment._id,
      title: assignment.title,
      description: assignment.description,
      dueDate: assignment.dueDate ? assignment.dueDate.split("T")[0] : "",
    });
    setOpenEdit(true);
  };

  const handleEditSave = async () => {
    try {
      await axios.put(`http://localhost:8000/assignments/${currentAssignment._id}`, {
        title: currentAssignment.title,
        description: currentAssignment.description,
        dueDate: currentAssignment.dueDate,
      });

      setFetchedAssignments((prev) =>
        prev.map((a) =>
          a._id === currentAssignment._id ? { ...a, ...currentAssignment } : a
        )
      );
      setOpenEdit(false);
    } catch (error) {
      console.error("Error updating assignment:", error);
    }
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this assignment?")) return;

  try {
    await axios.delete(`http://localhost:8000/assignments/${id}`);
    setFetchedAssignments(prev => prev.filter(a => a._id !== id));
  } catch (error) {
    console.error("Error deleting assignment:", error);
    alert("Failed to delete assignment");
  }
};

const handleEndAssignment = async (assignmentId) => {
  try {
    if (!window.confirm("Are you sure you want to end this assignment? Once ended, it will be marked as Completed.")) return;

    await axios.put(`http://localhost:8000/assignments/${assignmentId}`, {
      status: "Completed",
    });

    // Update local state
    setFetchedAssignments((prev) =>
      prev.map((a) =>
        a._id === assignmentId ? { ...a, status: "Completed" } : a
      )
    );

    alert("Assignment marked as Completed successfully!");
  } catch (error) {
    console.error("Error ending assignment:", error);
    alert("Failed to end assignment");
  }
};

const handleMarkReviewed = async (submissionId, assignmentId) => {
  try {
    await axios.put(`http://localhost:8000/assignments/${assignmentId}/review/${submissionId}`);

    setCurrentSubmissions((prev) =>
      prev.map((s) =>
        s._id === submissionId ? { ...s, reviewed: true } : s
      )
    );

    alert("Submission marked as reviewed!");
  } catch (error) {
    console.error("Error updating review status:", error);
    alert("Failed to update review status");
  }
};



  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7f9fc" }}>
      {/* Navbar */}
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
            <img
              src="./Images/eduportallogo.png"
              alt="EduPortal Logo"
              style={{ height: 100 }}
            />
          </Box>

          {/* Right Section */}
          <Box display="flex" alignItems="center" gap={2}>
            {/* Add Assignment */}
            <Tooltip title="Add New Assignment" TransitionComponent={Zoom}>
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

            {/* Logout */}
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
         Welcome To Teacher Dashboard
        </Typography>
      </Divider>
       {/* Filter Dropdown */}
      <Box sx={{ mb: 3, px: 2, maxWidth: 200 }}>
        <TextField
          select
          label="Filter by Status"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          fullWidth
          size="small"
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Draft">Draft</MenuItem>
          <MenuItem value="Published">Published</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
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
          {filter} Assignments
        </Typography>
      </Divider>

     

      {/* Assignment Cards */}
   <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "flex-start",
        }}
      >
        {fetchedAssignments
          .filter((a) => filter === "All" || a.status === filter)
          .map((assignment) => (
            <Card
              key={assignment._id}
              sx={{
                flex: "1 1 calc(25% - 16px)",
                minWidth: 250,
                maxWidth: 300,
                borderRadius: 2,
                boxShadow: 3,
              }}
            >
              <CardHeader
                title={assignment.title}
                action={
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: "0.85rem",
                      color:
                        assignment.status === "Draft"
                          ? "gray"
                          : assignment.status === "Published"
                          ? "orange"
                          : "green",
                    }}
                  >
                    {assignment.status}
                  </Typography>
                }
              />

              <Divider />

              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {assignment.description || "-"}
                </Typography>

                <Box
                  sx={{
                    mt: 1,
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.85rem",
                    color: "text.secondary",
                  }}
                >
                  <Typography>Due:</Typography>
                  <Typography color="text.primary">
                    {assignment.dueDate
                      ? new Date(assignment.dueDate).toLocaleDateString()
                      : "-"}
                  </Typography>
                </Box>

                <Divider sx={{ my: 1 }} />

                {(assignment.status === "Published" ||
                  assignment.status === "Completed") && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Typography variant="body2" fontWeight="bold">
                      Submissions:
                    </Typography>
                    <Button
                      variant="text"
                      size="small"
                      onClick={() =>
  handleViewSubmissions(assignment.submissions || [], assignment._id)
}

                    >
                      {assignment.submissions?.length || 0}
                    </Button>
                  </Box>
                )}

                {/* Footer Actions */}
                {assignment.status === "Draft" && (
                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 1,
                    }}
                  >
                    <IconButton
                      color="primary"
                      onClick={() => handleEditClick(assignment)}
                    >
                      <EditIcon />
                    </IconButton>
                    <Button
                      variant="outlined"
                      color="warning"
                      size="small"
                      onClick={() => {
                        setPublishId(assignment._id);
                        setPublishDialogOpen(true);
                      }}
                    >
                      Publish
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(assignment._id)}
                    >
                      Delete
                    </Button>
                  </Box>
                )}

                {assignment.status === "Published" && (
                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleEndAssignment(assignment._id)}
                    >
                      End Assignment
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
      </Box>

      {/* Edit Assignment Dialog */}
<Dialog
  open={openEdit}
  onClose={() => setOpenEdit(false)}
  PaperProps={{ sx: { borderRadius: 3, p: 2, minWidth: 400 } }}
>
  <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
    Edit Assignment
  </DialogTitle>
  <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
    <TextField
      label="Title"
      name="title"
      value={currentAssignment.title}
      onChange={(e) =>
        setCurrentAssignment({ ...currentAssignment, title: e.target.value })
      }
      fullWidth
      required
    />
    <TextField
      label="Description"
      name="description"
      value={currentAssignment.description}
      onChange={(e) =>
        setCurrentAssignment({
          ...currentAssignment,
          description: e.target.value,
        })
      }
      fullWidth
      multiline
      rows={3}
    />
    <TextField
      label="Due Date"
      name="dueDate"
      type="date"
      value={currentAssignment.dueDate}
      onChange={(e) =>
        setCurrentAssignment({
          ...currentAssignment,
          dueDate: e.target.value,
        })
      }
      fullWidth
       InputLabelProps={{ shrink: true }}
            inputProps={{
              min: new Date().toISOString().split("T")[0], // today
            }}
    />
  </DialogContent>
  <DialogActions sx={{ justifyContent: "center" }}>
    <Button
      onClick={() => setOpenEdit(false)}
      color="error"
      variant="outlined"
      sx={{ borderRadius: 2, textTransform: "none" }}
    >
      Cancel
    </Button>
    <Button
      onClick={handleEditSave}
      color="primary"
      variant="contained"
      sx={{
        borderRadius: 2,
        textTransform: "none",
        background: "linear-gradient(90deg, #1976d2, #42a5f5)",
      }}
    >
      Save Changes
    </Button>
  </DialogActions>
</Dialog>


      {/* Submissions Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle style={{fontWeight:"bold"}}>Submitted Students</DialogTitle> <Divider></Divider>
       <DialogContent>
  {currentSubmissions.length === 0 ? (
    <Typography>No submissions yet.</Typography>
  ) : (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell><strong>Name</strong></TableCell>
          {/* <TableCell><strong>Email</strong></TableCell> */}
          <TableCell><strong>Submitted Answer</strong></TableCell>
          <TableCell><strong>Submitted Date</strong></TableCell>
          <TableCell><strong>Reviewed</strong></TableCell>
          <TableCell><strong>Action</strong></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {currentSubmissions.map((s, index) => (
          <TableRow key={index}>
            <TableCell>{s.studentName || "-"}</TableCell>
            {/* <TableCell>{s.studentEmail || "-"}</TableCell> */}
            <TableCell
              sx={{
                maxWidth: 200,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {s.answer || "-"}
            </TableCell>
            <TableCell>
              {s.submittedAt
                ? new Date(s.submittedAt).toLocaleString()
                : "-"}
            </TableCell>
            <TableCell>{s.reviewed ? "✅ Yes" : "❌ No"}</TableCell>
            <TableCell>
             <Button
  variant="outlined"
  size="small"
  color="success"
  onClick={() => handleMarkReviewed(s._id, currentAssignmentId)}
  disabled={s.reviewed}
>
  {s.reviewed ? "Reviewed" : "Mark Reviewed"}
</Button>

            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )}
</DialogContent>

      </Dialog>
  
      {/* Add Assignment Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{ sx: { borderRadius: 3, p: 2, minWidth: 400 } }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
          Add New Assignment
        </DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Title"
            name="title"
            value={assignment.title}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Description"
            name="description"
            value={assignment.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={3}
          />
          <TextField
            label="Due Date"
            name="dueDate"
            type="date"
            value={assignment.dueDate}
            onChange={handleChange}
            fullWidth
            InputLabelProps={{ shrink: true }}
            inputProps={{
              min: new Date().toISOString().split("T")[0], // today
            }}
          />
          <TextField
            select
            label="Status"
            name="status"
            value={assignment.status}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Draft">Draft</MenuItem>
            <MenuItem value="Published">Published</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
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
            Add Assignment
          </Button>
        </DialogActions>
      </Dialog>


      {/* Publish Confirmation Modal */}
      <Dialog
  open={publishDialogOpen}
  onClose={() => setPublishDialogOpen(false)}
>
  <DialogTitle style={{fontWeight:"bold"}}>Confirm Publish</DialogTitle> <Divider></Divider>
  <DialogContent>
    <Typography>
      Are you sure you want to publish this assignment?
    </Typography>
  </DialogContent> <Divider></Divider>
  <DialogActions>
    <Button color="error" onClick={() => setPublishDialogOpen(false)}>Cancel</Button>
    <Button
      variant="outlined"
      color="warning"
      onClick={async () => {
        try {
          await axios.put(`http://localhost:8000/assignments/${publishId}`, { status: "Published" });
          setFetchedAssignments(prev =>
            prev.map(a => (a._id === publishId ? { ...a, status: "Published" } : a))
          );
        } catch (error) {
          console.error(error);
        } finally {
          setPublishDialogOpen(false);
        }
      }}
    >
      Publish
    </Button>
  </DialogActions>
</Dialog>

    </Box>
  );
}

export default TeacherHome;
