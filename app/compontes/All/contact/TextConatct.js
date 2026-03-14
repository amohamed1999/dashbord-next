"use client" 
import { Box , Typography, useTheme} from '@mui/material';

const TextConatct = () => {
    const theme=useTheme()
  return (
    <Box mb={4}>
    <Typography sx={{ color: theme.palette.info.light, fontWeight: "bold" }} variant="h5">CONTACTS</Typography>
    <Typography variant="body1">List of Contacts For Future Reference</Typography>
  </Box>
  )
}

export default TextConatct
