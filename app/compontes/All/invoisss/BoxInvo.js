"use client";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { rows, columns } from "d:/next_15/next-app/app/Data/DataContact";
import { Box } from "@mui/material";

const BoxInvo = () => {
  return (
    <Box sx={{ width: "98%", height: "100%", overflow: "auto", mx: "auto" }}>
      <DataGrid
        checkboxSelection
        slots={{ toolbar: GridToolbar }}
        rows={rows}
        columns={columns}
        pageSize={10}
        pageSizeOptions={[5, 10, 20, 100]}
        autoHeight
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default BoxInvo;
