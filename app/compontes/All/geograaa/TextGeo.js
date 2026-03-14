"use client"
import { useTheme, Box, Typography } from "@mui/material";
const TextGeo = () => {
    const theme = useTheme();
  return (
    <Box>
    <Typography
      sx={{ color: theme.palette.info.light, fontWeight: "bold" }}
      variant="h5"
    >
      GEOGRAPHY
    </Typography>
    <Typography variant="body1">Simple Geography Chart</Typography>
  </Box>
  )
}

export default TextGeo