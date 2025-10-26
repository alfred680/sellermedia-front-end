import React, { useState } from 'react'
import Priews from './component/Priews'
import Box from './component/Box'

function Form() {
    const[formdata,setformdata]=useState({
        productdata:{
            productname:"",
            brand:"",
            timeperiod:"",
            contact:"",
            price:""

        }

    })
    return (
        <div className="  bg-info-subtle " style={{height:"700px "}}>
            <div className="row">
                <div className="col-6">
                    <Priews formdata={formdata} setformdata={setformdata}/>
                </div>
                <div className="col-6">
                    <Box formdata={formdata} setformdata={setformdata}/>
                </div>
            </div>
        </div>
    )
}

export default Form