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
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function AddBookPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    publishedYear: "",
    category: "",
    rackNo: "",
    totalCopies: "",
    publisher: "",
    description: ""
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
    // Clear messages when user starts typing
    if (success) setSuccess(false);
    if (error) setError("");
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to add book");
      }

      const data = await res.json();
      setSuccess(true);
      
      // reset form
      setFormData({
        title: "",
        author: "",
        isbn: "",
        publishedYear: "",
        category: "",
        rackNo: "",
        totalCopies: "",
        publisher: "",
        description: ""
      });

      // Auto hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (error) {
      console.error(error);
      setError("Failed to add book. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Simple icon components using text/symbols
  const BookIcon = () => (
    <span style={{ fontSize: "20px" }}>📖</span>
  );

  const AuthorIcon = () => (
    <span style={{ fontSize: "20px" }}>👤</span>
  );

  const BarcodeIcon = () => (
    <span style={{ fontSize: "20px" }}>📋</span>
  );

  const CalendarIcon = () => (
    <span style={{ fontSize: "20px" }}>📅</span>
  );

  const BackIcon = () => (
    <span style={{ marginRight: "8px" }}>←</span>
  );

  const SaveIcon = () => (
    <span style={{ marginRight: "8px" }}>💾</span>
  );

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => router.back()}
          sx={{ mb: 2, textTransform: "none" }}
        >
          Back to Books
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
            <span style={{ color: "white", fontSize: "24px" }}>📚</span>
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary">
              Add New Book
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Fill in the book details to add to your library collection
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Status Alerts */}
      {success && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
          ✅ Book added successfully to the library!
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
            {/* Basic Information Section */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "primary.main" }}>
                Basic Information
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Book Title"
                name="title"
                value={formData.title}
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
                required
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
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BarcodeIcon />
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
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                fullWidth
                placeholder="e.g., Fiction, Science, Technology"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            {/* Additional Details Section */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "primary.main" }}>
                Additional Details
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                label="Published Year"
                name="publishedYear"
                value={formData.publishedYear}
                onChange={handleChange}
                type="number"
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

            <Grid item xs={12} md={4}>
              <TextField
                label="Rack Number"
                name="rackNo"
                value={formData.rackNo}
                onChange={handleChange}
                fullWidth
                placeholder="e.g., A-12"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                label="Total Copies"
                name="totalCopies"
                value={formData.totalCopies}
                onChange={handleChange}
                type="number"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Publisher"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                fullWidth
                placeholder="Publisher name"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={3}
                fullWidth
                placeholder="Enter book description, summary, or notes..."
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
                  onClick={() => router.back()}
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
                  {loading ? "Saving..." : "Save Book"}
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
            💡 <strong>Tip:</strong> Fill all required fields (Title and Author) to ensure proper book cataloging.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}