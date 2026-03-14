"use client"
import { Box, Button, Stack, Typography , useTheme } from "@mui/material";
import {DownloadOutlined } from "@mui/icons-material";

const TextHome = () => {
    const theme=useTheme()
  return (
    <>
      <Stack direction={"row"} justifyContent={"space-between"} alignItems={"center"}>
   <Box>
      <Typography sx={{color:theme.palette.info.light , fontWeight:""}} variant="h5">DASHBORD</Typography>
      <Typography variant="body1">Welcome to your Dashbord</Typography>
    </Box>
    <Box sx={{textAlign:"right", marginBlock:"5px"}}>
    <Button variant="contained" color="primary" sx={{padding:"6px 8px" , textTransform:"capitalize"}}>
      <DownloadOutlined/>
      Download Reports
     </Button>
    </Box>
   </Stack>
    </>
  )
}

export default TextHome