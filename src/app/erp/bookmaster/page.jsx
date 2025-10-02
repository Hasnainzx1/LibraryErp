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
import { Add, Edit, Book, Delete } from "@mui/icons-material";
import Confrim from '../../components/Confrim.jsx';
const BooksPage = () => {
  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);

  // API call function (reusable for refresh)
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Error fetching books:", err);
      setError("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // delete function
  const handleDelete = async () => {
    try {
      const res = await fetch("/api/books", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedBookId }),
      });

      if (res.ok) {
        await fetchBooks(); // refresh table data
      } else {
        console.error("Failed to delete book");
      }
    } catch (error) {
      console.error("Error deleting book:", error);
    } finally {
      setConfirmOpen(false);
      setSelectedBookId(null);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Fiction: "primary",
      Science: "success",
      Technology: "info",
      History: "warning",
      Biography: "secondary",
      default: "default",
    };
    return colors[category] || colors.default;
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
          <Book sx={{ fontSize: 32, color: "primary.main" }} />
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary">
              Books Master
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your library collection efficiently
            </Typography>
          </Box>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={() => router.push("/erp/bookmaster/Newbook")}
        >
          Add New Book
        </Button>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Books Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white" }}>Title</TableCell>
              <TableCell sx={{ color: "white" }}>Author</TableCell>
              <TableCell sx={{ color: "white" }}>Category</TableCell>
              <TableCell sx={{ color: "white" }}>ISBN</TableCell>
              <TableCell sx={{ color: "white" }}>Rack No</TableCell>
              <TableCell sx={{ color: "white" }}>Copies</TableCell>
              <TableCell sx={{ color: "white" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              Array.from(new Array(5)).map((_, index) => (
                <TableRow key={index}>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="text" /></TableCell>
                  <TableCell><Skeleton variant="circular" width={40} height={40} /></TableCell>
                </TableRow>
              ))
            ) : books.length > 0 ? (
              books.map((book, index) => (
                <TableRow key={index}>
                  <TableCell>{book.Title || book.title}</TableCell>
                  <TableCell>{book.Author || book.author}</TableCell>
                  <TableCell>
                    <Chip
                      label={book.Category || book.category}
                      color={getCategoryColor(book.Category || book.category)}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{book.ISBN || book.isbn}</TableCell>
                  <TableCell>{book.RackNo || book.rackNo}</TableCell>
                  <TableCell>{book.TotalCopies || book.totalCopies}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>

                      <Tooltip title="Delete Book">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => {
                            setSelectedBookId(book._id); // set id
                            setConfirmOpen(true); // open confirm
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No Books Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>


      <Confrim
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete Book"
        content="Are you sure you want to delete this book?"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </Box>
  );
};

export default BooksPage;
