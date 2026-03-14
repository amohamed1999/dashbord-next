"use client"
import { Typography , useTheme , Box} from '@mui/material';
const TextFaq = () => {
     const theme=useTheme()
  return (
    <Box>
      <Typography sx={{ color: theme.palette.info.light, fontWeight: "bold" }} variant="h5">FAQ</Typography>
      
    </Box>
  )
}

export default TextFaq
