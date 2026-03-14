"use client" 
import { Box , Typography, useTheme} from '@mui/material';

const TextInov = () => {
    const theme=useTheme()
  return (
    <Box>
      <Typography sx={{ color: theme.palette.info.light, fontWeight: "bold" }} variant="h5">INVOICES</Typography>
      <Typography variant="body1">List of Invoices Balance</Typography>
    </Box>
    
    
  )
}

export default TextInov