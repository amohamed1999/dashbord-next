'use client'
import { DataGrid } from '@mui/x-data-grid';
import { rows } from '@/app/Data/DataUsers';
import { Box , Typography, useTheme} from '@mui/material';
import { AdminPanelSettingsOutlined , LockOpenOutlined , SecurityOutlined } from '@mui/icons-material';


const BoxTeam = () => {
    const theme=useTheme()
    const columns = [
        { field: 'id', headerName: 'ID', flex: 1 },
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'email', headerName: 'Email', flex: 1 },
        { field: 'age', headerName: 'Age', flex: 1 },
        { field: 'phoness', headerName: 'Phone', flex: 1 },
        { field: 'access', headerName: 'Access', flex: 1 , pt:"10px" , renderCell: ({ row }) => {
          return (
      
            
            <Box sx={{
              backgroundColor: row.access === "Admin" ? theme.palette.primary.dark : row.access === "Manager" ? theme.palette.secondary.dark : "#3da58a",
              width: "99px",
              borderRadius: "3px",
              textAlign: "center",
              p: "5px",
              display: "flex",
              justifyContent: "space-evenly",
              alignContent: "center"
            }}>
                {row.access === "Admin" && (<AdminPanelSettingsOutlined fontSize='small' sx={{ color: "#fff" }} />)}
                {row.access === "Manager" && (<SecurityOutlined fontSize='small' sx={{ color: "#fff" }} />)}
                {row.access === "User" && (<LockOpenOutlined fontSize='small' sx={{ color: "#fff" }} />)}
                <Typography variant="body1" sx={{ fontSize: "13px", color: "#fff" }}>{row.access}</Typography>
              </Box>
              
          
          );
        }},
      ];
  return (
    <Box sx={{ width: '98%', height: '100%', overflow: 'auto', mx: "auto" }}>
    <DataGrid
      rows={rows}
      columns={columns}
      pageSize={10}
      pageSizeOptions={[5, 10, 20, 100]}
      autoHeight
      disableRowSelectionOnClick />
  </Box>
  
  )
}

export default BoxTeam