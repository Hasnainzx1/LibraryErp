"use client";
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Stack,
  Paper,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  InputAdornment,
  Grid,
  Divider,
  MenuItem,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function page() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    bookTitle: "",
    author: "",
    isbn: "",
    requestedBy: "",
    requestDate: new Date().toISOString().split('T')[0],
    priority: "Medium",
    urgency: "",
    reason: "",
    additionalNotes: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (success) setSuccess(false);
    if (error) setError("");
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/book-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          status: "Pending" // Default status
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add book request");
      }

      const data = await res.json();
      setSuccess(true);
      
      // reset form
      setFormData({
        bookTitle: "",
        author: "",
        isbn: "",
        requestedBy: "",
        requestDate: new Date().toISOString().split('T')[0],
        priority: "Medium",
        urgency: "",
        reason: "",
        additionalNotes: ""
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (error) {
      console.error(error);
      setError("Failed to add book request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Simple icon components
  const BookIcon = () => <span style={{ fontSize: "20px" }}>📖</span>;
  const AuthorIcon = () => <span style={{ fontSize: "20px" }}>👤</span>;
  const UserIcon = () => <span style={{ fontSize: "20px" }}>👨‍💼</span>;
  const CalendarIcon = () => <span style={{ fontSize: "20px" }}>📅</span>;
  const PriorityIcon = () => <span style={{ fontSize: "20px" }}>⚡</span>;
  const BackIcon = () => <span style={{ marginRight: "8px" }}>←</span>;
  const SaveIcon = () => <span style={{ marginRight: "8px" }}>💾</span>;

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => router.push("/erp/requestBook/")}
          sx={{ mb: 2, textTransform: "none" }}
        >
          Back to Requests
        </Button>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
          <Box sx={{ 
            width: 48, 
            height: 48, 
            backgroundColor: "primary.main", 
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <span style={{ color: "white", fontSize: "24px" }}>📋</span>
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary">
              Add Book Request
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit a new book request for the library
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Status Alerts */}
      {success && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
          ✅ Book request submitted successfully!
        </Alert>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          ❌ {error}
        </Alert>
      )}

      <Paper 
        sx={{ 
          p: 4, 
          borderRadius: 3, 
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
        }}
      >
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Book Information Section */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "primary.main" }}>
                Book Information
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Book Title"
                name="bookTitle"
                value={formData.bookTitle}
                onChange={handleChange}
                required
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BookIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AuthorIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="ISBN"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            {/* Request Details Section */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "primary.main" }}>
                Request Details
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Requested By"
                name="requestedBy"
                value={formData.requestedBy}
                onChange={handleChange}
                required
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <UserIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Request Date"
                name="requestDate"
                value={formData.requestDate}
                onChange={handleChange}
                type="date"
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                select
                label="Priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PriorityIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              >
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                fullWidth
                placeholder="e.g., Needed for course, Research, etc."
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Reason for Request"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                multiline
                rows={2}
                fullWidth
                placeholder="Why is this book needed?"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Additional Notes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                multiline
                rows={2}
                fullWidth
                placeholder="Any additional information or special requirements..."
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            {/* Action Buttons */}
            <Grid item xs={12}>
              <Box sx={{ 
                display: "flex", 
                gap: 2, 
                justifyContent: "flex-end",
                pt: 2,
                borderTop: "1px solid #e0e0e0"
              }}>
                <Button
                  variant="outlined"
                  onClick={() => router.push("/erp/requested-books")}
                  disabled={loading}
                  sx={{ 
                    borderRadius: 2,
                    px: 4,
                    textTransform: "none"
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={16} /> : <SaveIcon />}
                  sx={{ 
                    borderRadius: 2,
                    px: 4,
                    textTransform: "none",
                    minWidth: 120
                  }}
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>

      {/* Quick Stats Card */}
      <Card sx={{ mt: 3, borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <CardContent>
          <Typography variant="body2" color="text.secondary">
            💡 <strong>Tip:</strong> All requests will be reviewed by the library staff. High priority requests are processed first.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}