import React, { useState, useContext, useEffect } from 'react';
import { Box, Button, Typography, Grid, FormControlLabel, Checkbox, Chip, TextField } from '@mui/material';
import JobCard from './JobCard';
import { jobsData, JobCategories, JobLocations, assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';




const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter } = useContext(AppContext);
  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  
  const jobsPerPage = 6;

  // Filter jobs based on selected categories, locations, and search filters
  const filterJobs = (jobs) => {
    return jobs.filter((job) => {
      const categoryMatch = selectedCategories.length ? selectedCategories.includes(job.category) : true;
      const locationMatch = selectedLocations.length ? selectedLocations.includes(job.location) : true;
      const titleMatch = searchFilter.title ? job.title.toLowerCase().includes(searchFilter.title.toLowerCase()) : true;
      const locationSearchMatch = searchFilter.location ? job.location.toLowerCase().includes(searchFilter.location.toLowerCase()) : true;

      return categoryMatch && locationMatch && titleMatch && locationSearchMatch;
    });
  };

  const filteredJobs = filterJobs(jobsData);  // Get the filtered list of jobs
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);  // Calculate total pages based on filtered jobs
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle category checkbox changes
  const handleCategoryChange = (event) => {
    const { checked, value } = event.target;
    setSelectedCategories((prev) =>
      checked ? [...prev, value] : prev.filter((category) => category !== value)
    );
  };

  // Handle location checkbox changes
  const handleLocationChange = (event) => {
    const { checked, value } = event.target;
    setSelectedLocations((prev) =>
      checked ? [...prev, value] : prev.filter((location) => location !== value)
    );
  };

  // Handle title search input
  const handleTitleSearchChange = (event) => {
    setSearchFilter((prev) => ({
      ...prev,
      title: event.target.value,
    }));
    setCurrentPage(1); // Reset to the first page when a new search is made
  };

  // Handle location search input
  const handleLocationSearchChange = (event) => {
    setSearchFilter((prev) => ({
      ...prev,
      location: event.target.value,
    }));
    setCurrentPage(1); // Reset to the first page when a new search is made
  };

  return (
    <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={3} width="100%" flexWrap="wrap" marginTop={10}>
      {/* Filters Column */}
      <Box
        width={{ xs: '100%', sm: '22%' }}
        ml={{ sm: 2 }}
        sx={{
          display: { xs: showFilter ? 'block' : 'none', lg: 'block' },
        }}
      >
        {isSearched && (searchFilter.title || searchFilter.location) && (
          <>
            <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
              Current search
            </Typography>
            <Box gap={2} display="flex" flexWrap="wrap">
              {searchFilter.title && (
                <Chip
                  label={searchFilter.title}
                  onDelete={() => setSearchFilter((prev) => ({ ...prev, title: '' }))}
                  style={{ backgroundColor: 'lightcoral' }}
                />
              )}
              {searchFilter.location && (
                <Chip
                  label={searchFilter.location}
                  onDelete={() => setSearchFilter((prev) => ({ ...prev, location: '' }))}
                  style={{ backgroundColor: 'lightskyblue' }}
                />
              )}
            </Box>
          </>
        )}

        <Box>
          <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
            Search Categories
          </Typography>
          <Box display="flex" flexDirection="column">
            {JobCategories.map((Category) => (
              <FormControlLabel
                key={Category}
                control={<Checkbox value={Category} onChange={handleCategoryChange} />}
                label={Category}
              />
            ))}
          </Box>
        </Box>

        <Box mt={5}>
          <Typography variant="h6" fontWeight="bold" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
            Search the location
          </Typography>
          <Box display="flex" flexDirection="column">
            {JobLocations.map((location) => (
              <FormControlLabel
                key={location}
                control={<Checkbox value={location} onChange={handleLocationChange} />}
                label={location}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Toggle Button for Filters */}
      <Button
        sx={{
          padding: '6px 24px',
          borderRadius: '4px',
          border: '1px solid #D1D5DB',
          display: { lg: 'none', xs: 'inline-flex' },
        }}
        onClick={() => setShowFilter((prev) => !prev)}
      >
        {showFilter ? 'Close' : 'Filters'}
      </Button>

      {/* Job Listing Column */}
      <Box width={{ xs: '100%', sm: '75%' }} id="job-list">
        <Typography variant="h5" fontWeight="bold" sx={{ fontSize: { xs: '1.5rem', sm: '2rem' }, marginBottom: '15px' }}>
          Recommended Jobs
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {currentJobs.map((job, index) => (
            <JobCard key={index} job={job} />
          ))}
        </Box>

        {/* Pagination Controls */}
        {filteredJobs.length > jobsPerPage && (
          <Box display="flex" justifyContent="center" alignItems="center" mt={3} mb={5}>
            <Button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              sx={{ marginRight: '10px' }}
            >
              <img src={assets.left_arrow_icon} alt="Previous" />
            </Button>
            {Array.from({ length: totalPages }).map((_, index) => (
              <Button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                variant={currentPage === index + 1 ? 'contained' : 'outlined'}
                sx={{ margin: '0 5px' }}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              sx={{ marginLeft: '10px' }}
            >
              <img src={assets.right_arrow_icon} alt="Next" />
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default JobListing;
