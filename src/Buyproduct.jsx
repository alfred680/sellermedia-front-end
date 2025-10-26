import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { addProductAPI, deleteproductAPI } from './service/allAPI';
import Button from '@mui/material/Button'


function Buyproduct() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const result = await addProductAPI();
      console.log(result);
      setProducts(result.data)


      
    } catch (err) {
      console.error(err);
    }
   
  }
   const productdelete=async(id)=>{
        const result=await deleteproductAPI(id);
        console.log(result);
        getProducts()
        
        

    }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div  style={{ backgroundColor: "#E8E6FA", minHeight: "100vh", paddingTop: "20px" }}>
        <h2 className='text-center'>All Product</h2>
      <div className='d-flex flex-wrap'>
          {products.length > 0 ? products.map((item) => (
            <Box key={item.id} sx={{ width: "400px", margin: "20px auto" }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h5" gutterBottom align="center">
                    {item.productdata.productname || "Product Name"}
                  </Typography>
                  <Typography variant="subtitle1"><b>Brand:</b> {item.productdata.brand}</Typography>
                  <Typography variant="subtitle1"><b>Time Period:</b> {item.productdata.timeperiod}</Typography>
                  <Typography variant="subtitle1"><b>Contact: +91 </b> {item.productdata.contact}</Typography>
                  <Typography variant="subtitle1"><b>Price: ₹</b>{item.productdata.price}</Typography>
                </CardContent>
                <CardActions>
                    <Button onClick={()=>productdelete(item.id)} variant="contained" color='error'>delete</Button>
                  
                </CardActions>
              </Card>
            </Box>
          )) : (
            <p className='text-center mt-5 p-2'>No products available.</p>
          )}
      </div>
    </div>
  );
}

export default Buyproduct;
