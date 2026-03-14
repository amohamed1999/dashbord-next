"use client"
import {useTheme , Typography , Box } from '@mui/material';

const TextForm = () => {
    const theme=useTheme()
  return (
    <Box>
      <Typography sx={{color:theme.palette.info.light , fontWeight:"bold"}} variant="h5">CREATE USER</Typography>
      <Typography variant="body1">Create a New User Profile</Typography>
    </Box>
    
  )
}

export default TextForm
