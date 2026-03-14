"use client"
import { useTheme, Box, Typography } from "@mui/material";

const TextLines = () => {
    const theme = useTheme();
  return (
    <Box>
    <Typography
      sx={{ color: theme.palette.info.light, fontWeight: "bold" }}
      variant="h5"
    >
      LINE GRAPH
    </Typography>
  </Box>
  )
}

export default TextLines
