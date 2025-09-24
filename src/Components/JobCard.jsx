import React from 'react';
import { Box, Typography, Button, Avatar, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const JobCard = ({ job }) => {
  const navigate = useNavigate();
 
  const description = job.description?.slice(0, 150) || "No description available";

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg,rgb(245, 237, 245),rgb(249, 249, 249))", border: 1, p: 2, boxShadow: 3, borderRadius: 2, display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Avatar sx={{ height: 40, width: 40 }} src={job.companyId.image} alt={job.companyId.name} />
      </Box>
      <Typography
        variant="h6"
        sx={{ fontWeight: 'bold', mt: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
      >
        {job.title}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
        <Chip sx={{ color: 'black', backgroundColor: 'lightseagreen' }} label={job.location} />
        <Chip sx={{ color: 'black', backgroundColor: 'lightgreen' }} label={job.level} />
      </Box>
      <Typography
        variant="body2"
        sx={{
          color: 'text.secondary',
          mt: 1,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: 3,
        }}
        dangerouslySetInnerHTML={{ __html: description }}
      />
      <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <Button
          onClick={() => {
            navigate(`/apply-job/${job._id}`, { state: { job } });
            scrollTo(0, 0);
          }}
          variant="contained"
          color="primary"
          sx={{ flex: '1 1 auto', minWidth: '120px' }}
        >
          Apply
        </Button>
        <Button
          onClick={() => {
            navigate(`/apply-job/${job._id}`, { state: { job } });
            scrollTo(0, 0);
          }}
          variant="outlined"
          color="secondary"
          sx={{ flex: '1 1 auto', minWidth: '120px' }}
        >
          Learn more
        </Button>
      </Box>
    </Box>
  );
};

export default JobCard;
