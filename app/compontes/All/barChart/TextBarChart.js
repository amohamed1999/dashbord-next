"use client";
import { useTheme, Box, Typography } from "@mui/material";
const TextBarChart = () => {
    const theme = useTheme();
  return (
    <Box>
    <Typography
      sx={{ color: theme.palette.info.light, fontWeight: "bold" }}
      variant="h5"
    >
      BAR CHART
    </Typography>
  </Box>
  )
}

export default TextBarChart
