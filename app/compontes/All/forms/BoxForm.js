"use client"
import * as React from 'react';
import { Button, Stack} from '@mui/material';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";


const schema = yup
  .object({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    email: yup.string().email("Invalid email format").required("Email is required"),
    contact: yup.string().matches(/^[0-9]{11}$/, 'Contact number must be 10 digits').required('Contact number is required'),
    address1: yup.string().required('Address 1 is required'),
    address2: yup.string().required('Address 2 is required'),
    role: yup.string().required('Role is required'),
  })
  .required()

const BoxForm = () => {

   
    
    
      const {
        register,
        handleSubmit,
        formState: { errors },
        reset
      } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
          role: '', 
        }
      });
    
      const onSubmit = async (data) => {
        try{
          console.log("Information is valid", data);
          toast.success("Information is valid", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            className: "custom-toast",
          });
    
    
        }
        catch{
          toast.success("Information is not valid", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            className: "custom-toast",
          });
        }
      }
  return (
    <>
    <Box
          onSubmit={handleSubmit(onSubmit)}
          component="form"
          sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3
          }}
          noValidate
          autoComplete="off"
      >
          <Stack direction={"row"} sx={{ gap: 2 }}>
              <TextField
                  sx={{ flex: 1 }}
                  label="First Name"
                  variant="filled"
                  {...register('firstName')}
                  error={!!errors.firstName}
                  helperText={errors.firstName ? errors.firstName.message : ''} />
              <TextField
                  sx={{ flex: 1 }}
                  label="Last Name"
                  variant="filled"
                  {...register('lastName')}
                  error={!!errors.lastName}
                  helperText={errors.lastName ? errors.lastName.message : ''} />
          </Stack>
          <TextField
              label="Email"
              variant="filled"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email ? errors.email.message : ''} />
          <TextField
              label="Contact Number"
              variant="filled"
              {...register('contact')}
              error={!!errors.contact}
              helperText={errors.contact ? errors.contact.message : ''} />
          <TextField
              label="Address 1"
              variant="filled"
              {...register('address1')}
              error={!!errors.address1}
              helperText={errors.address1 ? errors.address1.message : ''} />
          <TextField
              label="Address 2"
              variant="filled"
              {...register('address2')}
              error={!!errors.address2}
              helperText={errors.address2 ? errors.address2.message : ''} />
          <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Role</InputLabel>
              <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  {...register('role')}
                  defaultValue=""
                  error={!!errors.role}
              >
                  <MenuItem value={"user"}>User</MenuItem>
                  <MenuItem value={"manager"}>Manager</MenuItem>
                  <MenuItem value={"admin"}>Admin</MenuItem>
              </Select>
          </FormControl>
          <Box sx={{ textAlign: "right" }}>
              <Button type='submit' variant='contained'>
                  Create New User
              </Button>
              <Button type='submit' variant='contained' sx={{ marginLeft: 2 }} onClick={() => reset()}>
                  Reset
              </Button>
          </Box>
      </Box>
      <ToastContainer />
      </>
  )
}

export default BoxForm
