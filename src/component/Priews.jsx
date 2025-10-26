import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { productAPI } from '../service/allAPI';
import Swal from 'sweetalert2';

function Priews({ formdata, setformdata }) {

  const submit = async () => {
    try {
      const res = await productAPI(formdata);
      console.log(res);
      Swal.fire({
        title: "success!",
        text: "product is add",
        icon: "success"
      });

       setformdata({
        productdata: {
          productname: "",
          brand: "",
          timeperiod: "",
          contact: "",
          price: ""
        }
      });






    } catch (err) {
      console.log(err);


    }
  }

  return (

    <div>
      <div className='d-flex justify-content-center row ms-2 mt-5 border p-4 bg-white'>
        <h2 className='text-center mb-4'>ADD PRODUCT </h2>

        <TextField value={formdata?.productdata.productname} onChange={(e) => setformdata({ ...formdata, productdata: { ...formdata.productdata, productname: e.target.value } })} id="outlined-basic" label="product name" variant="outlined" />
        <TextField value={formdata?.productdata.brand} onChange={(e) => setformdata({ ...formdata, productdata: { ...formdata.productdata, brand: e.target.value } })} id="outlined-basic" label="brand" variant="outlined" />
        <TextField value={formdata?.productdata.timeperiod} onChange={(e) => setformdata({ ...formdata, productdata: { ...formdata.productdata, timeperiod: e.target.value } })} id="outlined-basic" label="used time period month (or)year" variant="outlined" />
        <TextField value={formdata?.productdata.contact} onChange={(e) => setformdata({ ...formdata, productdata: { ...formdata.productdata, contact: e.target.value } })} id="outlined-basic" label="contact info" variant="outlined" />
        <TextField value={formdata?.productdata.price} onChange={(e) => setformdata({ ...formdata, productdata: { ...formdata.productdata, price: e.target.value } })} id="outlined-basic" label="price " variant="outlined" />
        <Button onClick={submit} variant="contained" className='mt-4' style={{ width: "60px" }}>submit</Button>


      </div>
    </div>
  )
}

export default Priews