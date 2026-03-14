"use client"
import {
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import Lines from "d:/next_15/next-app/app/compontes/All/liness/Lines";
import { DownloadOutlined } from "@mui/icons-material";

const RowTwo = () => {
  const theme = useTheme();
  return (
    <Stack direction={"row"} flexWrap={"wrap"} gap={1} mt={3}>
      <Paper sx={{ maxWidth: 900, flexGrow: 1, minWidth: 400 }}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexWrap={"wrap"}
          display={"flex"}
          alignItems={"center"}
        >
          <Box>
            <Typography
              color={theme.palette.secondary.main}
              mb={1}
              mt={2}
              ml={4}
              variant="h6"
            >
              Revenue Generated
            </Typography>
            <Typography variant="body2" ml={4}>
              $59.342.32
            </Typography>
          </Box>

          <Box>
            <IconButton sx={{ mr: 3 }}>
              <DownloadOutlined />
            </IconButton>
          </Box>
        </Stack>
        <Lines mo={true} />
      </Paper>

      <Box maxHeight={350} flexGrow={1} minWidth={100}>
        <Paper>
          <Typography
            color={theme.palette.secondary.main}
            fontWeight={"bold"}
            p={1.2}
            variant="h6"
          >
            Recent Transactions
          </Typography>
        </Paper>
        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 1,
          }}
        >
          <Box p={1.2}>
            <Typography variant="body2" fontWeight={600}>
              test
            </Typography>
            <Typography variant="body2">test1</Typography>
          </Box>
          <Typography variant="body1">554</Typography>
          <Typography
            variant="body2"
            borderRadius={1.4}
            p={1}
            bgcolor={theme.palette.error.main}
            color={theme.palette.getContrastText(theme.palette.error.main)}
          >
            colcor
          </Typography>
        </Paper>
        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 1,
          }}
        >
          <Box p={1.2}>
            <Typography variant="body2" fontWeight={600}>
              test
            </Typography>
            <Typography variant="body2">test1</Typography>
          </Box>
          <Typography variant="body1">554</Typography>
          <Typography
            variant="body2"
            borderRadius={1.4}
            p={1}
            bgcolor={theme.palette.error.main}
            color={theme.palette.getContrastText(theme.palette.error.main)}
          >
            colcor
          </Typography>
        </Paper>

        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 1,
          }}
        >
          <Box p={1.2}>
            <Typography variant="body2" fontWeight={600}>
              test
            </Typography>
            <Typography variant="body2">test1</Typography>
          </Box>
          <Typography variant="body1">554</Typography>
          <Typography
            variant="body2"
            borderRadius={1.4}
            p={1}
            bgcolor={theme.palette.error.main}
            color={theme.palette.getContrastText(theme.palette.error.main)}
          >
            colcor
          </Typography>
        </Paper>

        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 1,
          }}
        >
          <Box p={1.2}>
            <Typography variant="body2" fontWeight={600}>
              test
            </Typography>
            <Typography variant="body2">test1</Typography>
          </Box>
          <Typography variant="body1">554</Typography>
          <Typography
            variant="body2"
            borderRadius={1.4}
            p={1}
            bgcolor={theme.palette.error.main}
            color={theme.palette.getContrastText(theme.palette.error.main)}
          >
            colcor
          </Typography>
        </Paper>
      </Box>
    </Stack>
  );
};

export default RowTwo;
