"use client"
import { Paper, Stack, Typography, useTheme } from "@mui/material";
import Bie from "../All/Bieee/Bie";
import BarChart from "../All/barChart/BarChart";
import Geogra from "../All/geograaa/Geogra";

const RowThree = () => {
  const theme = useTheme();
  return (
    <Stack mt={3} direction={"row"} flexWrap={"wrap"} gap={2}>
      <Paper sx={{ flexGrow: 1, width: "28%", minWidth: "400px" }}>
        <Typography
          color={theme.palette.secondary.main}
          sx={{ padding: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight={600}
        >
          Campaign
        </Typography>
        <Bie isDashbord={true} />
      </Paper>

      <Paper sx={{ flexGrow: 1, width: "33%", minWidth: "400px" }}>
        <Typography
          color={theme.palette.secondary.main}
          sx={{ padding: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight={600}
        >
          Sales Quantity
        </Typography>

        <BarChart isDashbord={true} />
      </Paper>

      <Paper sx={{ flexGrow: 1, width: "33%", minWidth: "400px" }}>
        <Geogra isDashbord={true} />
      </Paper>
    </Stack>
  );
};

export default RowThree;
