"use client";
import { useTheme, Box, Typography } from "@mui/material";

const TextBie = () => {
    const theme = useTheme();
  return (
    <Box>
    <Typography
      sx={{ color: theme.palette.info.light, fontWeight: "bold" }}
      variant="h5"
    >
      BIE
    </Typography>
  </Box>
  )
}

export default TextBie