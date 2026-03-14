'use client'
import { Box , Typography, useTheme} from '@mui/material';

const TextTeam = () => {
    const theme=useTheme()
  return (
    <Box mb={4}>
    <Typography sx={{ color: theme.palette.info.light, fontWeight: "bold" }} variant="h5">TEAM</Typography>
    <Typography variant="body1">Managing the Team Members</Typography>
  </Box>
  )
}

export default TextTeam
