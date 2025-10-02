"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Skeleton,
  Alert,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useRouter } from "next/navigation";

const page = () => {
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // API call
  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => {
        setRequests(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching book requests:", err);
        setError("Failed to load book requests");
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      Pending: "warning",
      Approved: "success",
      Rejected: "error",
      Completed: "info",
      default: "default"
    };
    return colors[status] || colors.default;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: "error",
      Medium: "warning",
      Low: "info",
      default: "default"
    };
    return colors[priority] || colors.default;
  };

  return (
    <Box sx={{ p: 4, maxWidth: "100%", overflow: "hidden" }}>
      {/* Top bar with Heading + Button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          pb: 2,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <span style={{ fontSize: "32px" }}>📚</span>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary">
              Requested Books
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage book requests from members
            </Typography>
          </Box>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<span>+</span>}
          onClick={() => router.push("/erp/requestBook/addrequest")}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            textTransform: "none",
            fontSize: "1rem",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            "&:hover": {
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }
          }}
        >
          Add New Request
        </Button>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Requests Table */}
      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          overflow: "hidden"
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Book Title</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Requested By</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Request Date</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Priority</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Status</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "1rem" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              // Loading Skeletons
              Array.from(new Array(5)).map((_, index) => (
                <TableRow key={index}>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" width={120} /></TableCell>
                  <TableCell><Skeleton variant="text" width={80} /></TableCell>
                  <TableCell><Skeleton variant="text" width={80} /></TableCell>
                  <TableCell><Skeleton variant="circular" width={40} height={40} /></TableCell>
                </TableRow>
              ))
            ) : requests.length > 0 ? (
              requests.map((request, index) => (
                <TableRow 
                  key={index}
                  sx={{ 
                    '&:hover': { 
                      backgroundColor: '#f8f9fa',
                      transition: 'all 0.2s ease'
                    },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <TableCell sx={{ fontWeight: "medium", fontSize: "1rem" }}>
                    {request.bookTitle}
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>
                    {request.requestedBy}
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>
                    {new Date(request.requestDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={request.priority} 
                      color={getPriorityColor(request.priority)}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={request.status} 
                      color={getStatusColor(request.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Tooltip title="View Details">
                        <IconButton size="small" color="info">
                          <span>👁️</span>
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit Request">
                        <IconButton size="small" color="primary">
                          <span>✏️</span>
                        </IconButton>
                      </Tooltip>
                      {request.status === "Pending" && (
                        <Tooltip title="Approve Request">
                          <IconButton size="small" color="success">
                            <span>✅</span>
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No Book Requests Found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Get started by adding your first book request
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<span>+</span>}
                    onClick={() => router.push("/erp/requested-books/new")}
                  >
                    Add First Request
                  </Button>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Stats Footer */}
      {requests.length > 0 && !loading && (
        <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="body2" color="text.secondary">
            Showing {requests.length} request{requests.length !== 1 ? 's' : ''}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Pending: {requests.filter(req => req.status === "Pending").length}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default page;