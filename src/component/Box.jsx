import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const WordCard = ({ formdata, setformdata }) => {
  const {productdata} = formdata

  return (
    <Box sx={{ width: "400px", margin: "100px auto" }}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" gutterBottom align="center">
            {formdata.productdata.productname || "Product Name"}
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            <b>Brand:</b> <i>{formdata.productdata.brand}</i>
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            <b>Time Period:</b> <b>{formdata.productdata. timeperiod}</b>
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            <b>Contact:+91 </b><b> {formdata.productdata. contact}</b>
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            <b>Price: ₹</b> {formdata.productdata.price}
          </Typography>
        </CardContent>

        <CardActions>
          
        </CardActions>
      </Card>
    </Box>
  );
};

export default WordCard;