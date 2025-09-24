import React, { useContext, useRef, useState } from 'react';
import { Box, Typography, Button, Grid2 } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';

const Head = () => {
  const navigate = useNavigate();
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
    console.log({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
  };

  return (
    <Box sx={{ backgroundColor: 'black', color: 'white', p: 5, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        Find Your Dream Job Here ✨
      </Typography>
      <Grid2 container className="search-bar">
        <Grid2 item xs={12} sm={5}>
          <div style={{ display: 'flex' }}>
            <img src={assets.search_icon} alt="" />
            <input
              type="text"
              placeholder="Job title or keyword"
              className="search-input"
              style={{ width: '100%', padding: '10px', fontSize: '16px' }}
              ref={titleRef}
            />
          </div>
        </Grid2>

        <Grid2 item xs={12} sm={5}>
          <div style={{ display: 'flex' }}>
            <img src={assets.location_icon} alt="" />
            <input
              type="search"
              placeholder="Search Location"
              className="search-input"
              style={{ width: '100%', padding: '10px', fontSize: '16px' }}
              ref={locationRef}
            />
          </div>
        </Grid2>

        <Grid2 item xs={12} sm={2}>
          <Button 
            variant="contained"
            color="primary"
            onClick={onSearch}
            sx={{ borderRadius: '30px', padding: '10px 30px' }}>
            Search
          </Button>
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default Head;
