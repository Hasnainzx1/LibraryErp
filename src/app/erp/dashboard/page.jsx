"use client";
import React from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  LinearProgress,
} from "@mui/material";
import { 
  Book, 
  Users, 
  TrendingUp, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  BarChart3,
  Calendar
} from "lucide-react";

const page = () => {
  // Mock data for page
  const statsData = [
    {
      title: "Total Books",
      value: "1,247",
      icon: <Book size={24} />,
      color: "primary",
      change: "+12%",
      description: "In library collection"
    },
    
    {
      title: "Pending Requests",
      value: "23",
      icon: <Clock size={24} />,
      color: "warning",
      change: "-3%",
      description: "Book requests"
    },
    {
      title: "Overdue Books",
      value: "8",
      icon: <AlertCircle size={24} />,
      color: "error",
      change: "+2%",
      description: "Need attention"
    }
  ];

  const recentActivities = [
    { id: 1, action: "New book added", user: "Admin", time: "2 mins ago", type: "success" },
    { id: 2, action: "Book request approved", user: "Librarian", time: "15 mins ago", type: "info" },
    { id: 3, action: "Member registered", user: "System", time: "1 hour ago", type: "success" },
    { id: 4, action: "Book returned late", user: "John Doe", time: "2 hours ago", type: "warning" },
    { id: 5, action: "New book request", user: "Sarah Smith", time: "3 hours ago", type: "info" },
  ];

  const quickStats = [
    { label: "Books Available", value: "1,089", percentage: 87 },
    { label: "Books Issued", value: "158", percentage: 13 },
    { label: "Requests Processed", value: "94%", percentage: 94 },
    { label: "Member Satisfaction", value: "4.8/5", percentage: 96 },
  ];

  return (
    <Box sx={{ p: 4, maxWidth: "100%", overflow: "hidden" }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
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
            <BarChart3 className="text-white" size={24} />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary">
         Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome back! Here's what's happening in your library.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsData.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{ 
                borderRadius: 3,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                  <Box>
                    <Typography variant="h4" fontWeight="bold" color="text.primary">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {stat.title}
                    </Typography>
                  </Box>
                  <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: `${stat.color}.light`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: `${stat.color}.main`
                  }}>
                    {stat.icon}
                  </Box>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="caption" color="text.secondary">
                    {stat.description}
                  </Typography>
                  <Chip 
                    label={stat.change} 
                    size="small"
                    color={stat.change.startsWith("+") ? "success" : "error"}
                    variant="outlined"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Activities */}
        <Grid item xs={12} md={8}>
          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3,
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" color="primary">
                Recent Activities
              </Typography>
              <Button 
                variant="outlined" 
                size="small"
                startIcon={<Clock size={16} />}
                sx={{ borderRadius: 2, textTransform: "none" }}
              >
                View All
              </Button>
            </Box>

            <List sx={{ p: 0 }}>
              {recentActivities.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <ListItem sx={{ px: 0, py: 1.5 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Box sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 1,
                        backgroundColor: 
                          activity.type === "success" ? "success.light" : 
                          activity.type === "warning" ? "warning.light" : "primary.light",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <CheckCircle 
                          size={16} 
                          color={
                            activity.type === "success" ? "#4caf50" : 
                            activity.type === "warning" ? "#ff9800" : "#2196f3"
                          } 
                        />
                      </Box>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body1" fontWeight="medium">
                          {activity.action}
                        </Typography>
                      }
                      secondary={
                        // FIX: Use component="span" on the Box to prevent <div> inside <p> error
                        <Box component="span" sx={{ display: "flex", gap: 1, alignItems: "center", mt: 0.5 }}>
                          <Typography variant="caption" color="text.secondary" component="span">
                            by {activity.user}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" component="span">
                            • {activity.time}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < recentActivities.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Quick Stats & Progress */}
        <Grid item xs={12} md={4}>
          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3,
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              mb: 3
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="primary" sx={{ mb: 3 }}>
              Library Stats
            </Typography>
            
            <Box sx={{ spaceY: 2 }}>
              {quickStats.map((stat, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Typography variant="body2" color="text.primary" fontWeight="medium">
                      {stat.label}
                    </Typography>
                    <Typography variant="body2" color="primary" fontWeight="bold">
                      {stat.value}
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={stat.percentage} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 3,
                      backgroundColor: "grey.200",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 3,
                        backgroundColor: 
                          stat.percentage > 80 ? "success.main" :
                          stat.percentage > 60 ? "primary.main" :
                          stat.percentage > 40 ? "warning.main" : "error.main"
                      }
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Quick Actions */}
          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3,
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="primary" sx={{ mb: 2 }}>
              Quick Actions
            </Typography>
            
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Button 
                variant="contained" 
                startIcon={<Book size={18} />}
                sx={{ borderRadius: 2, justifyContent: "flex-start", textTransform: "none" }}
              >
                Add New Book
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<Users size={18} />}
                sx={{ borderRadius: 2, justifyContent: "flex-start", textTransform: "none" }}
              >
                Manage Members
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<TrendingUp size={18} />}
                sx={{ borderRadius: 2, justifyContent: "flex-start", textTransform: "none" }}
              >
                View Reports
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Upcoming Events */}
      <Paper 
        sx={{ 
          p: 3, 
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          mt: 3,
          backgroundColor: "primary.50",
          border: "1px solid",
          borderColor: "primary.100"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Calendar className="text-primary" size={24} />
          <Typography variant="h6" fontWeight="bold" color="primary">
            Upcoming Event
          </Typography>
        </Box>
        <Typography variant="body1" color="text.primary" sx={{ mb: 1 }}>
          📚 Library Annual Book Fair - December 15, 2024
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Join us for our annual book fair featuring new arrivals, discounts, and author meetups.
        </Typography>
      </Paper>
    </Box>
  );
};

export default page;