import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Typography, Button, Avatar, Card, CardContent, CardActions, Grid, Grid2 } from '@mui/material';
import { assets, jobsData } from '../assets/assets';
import kconvert from 'k-convert';

const ApplyJob = () => {
  const location = useLocation();
  const job = location.state?.job; // Get the job data

  if (!job) {
    return <Typography variant="h6">No job data available</Typography>;
  }

  // Load jobs data from localStorage (if available)
  const storedJobs = JSON.parse(localStorage.getItem('jobsData')) || jobsData;

  // Check if the job is already applied
  const [isApplied, setIsApplied] = useState(
    storedJobs.find((jobItem) => jobItem._id === job._id)?.jobApplied || false
  );

  // Handle the apply button click
  const handleApply = () => {
    const updatedJobs = storedJobs.map((jobItem) =>
      jobItem._id === job._id ? { ...jobItem, jobApplied: true } : jobItem
    );

    // Save updated jobs data to localStorage
    localStorage.setItem('jobsData', JSON.stringify(updatedJobs));

    // Update local state to reflect the applied status
    setIsApplied(true);
  };

  return jobsData ? (
    <Card>
      <Box>
        <Box
          sx={{
            borderRadius: '32px',
            backgroundColor: 'rgba(135, 206, 250, 0.4)',
            backdropFilter: 'blur(15px)',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
            padding: 3,
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            {job.title}
          </Typography>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between', // Added here
              gap: 3,
              marginTop: 2, // Optional: Add margin if needed
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar sx={{ height: 40, width: 40 }} src={job.companyId?.image} alt={job.companyId?.name} />
              <span>
                <img src={assets.suitcase_icon} alt="" /> {job.companyId?.name}
              </span>
              <span>
                <img src={assets.location_icon} alt="" /> {job.location}
              </span>
              <span>
                <img src={assets.person_icon} alt="" /> {job.level}
              </span>
              <span>
                <img src={assets.money_icon} alt="" /> CTC: {kconvert.convertTo(job.salary)}
              </span>
            </Box>

            <CardActions>
              {isApplied ? (
                <Typography variant="h6" color="green">
                  Job Applied!
                </Typography>
              ) : (
                <Button variant="contained" color="primary" onClick={handleApply}>
                  Apply Now
                </Button>
              )}
            </CardActions>
          </Box>
        </Box>


        {/* Two-column layout for Responsibilities and Requirements */}
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Box>
              <CardContent>
                <Typography variant="h6" sx={{ color: 'gray' }}>
                  {job.location} - {job.level}
                </Typography>
                <Typography variant="body1" sx={{ mt: 2 }} dangerouslySetInnerHTML={{ __html: job.description }} />
              </CardContent>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              Requirements
            </Typography>
            <Typography variant="body1" sx={{ color: 'gray' }}>
              {job.requirements || 'No requirements listed'}
            </Typography>
          </Grid>
        </Grid>



      </Box>
    </Card>
  ) : (
    <Typography variant="h6">No job data available</Typography>
  );
};

export default ApplyJob;
