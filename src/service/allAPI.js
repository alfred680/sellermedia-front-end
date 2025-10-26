import { serverURL } from "./serverURL";
import { commonAPI } from "./commonApi";
import axios from "axios";



export const productAPI=async (reqbody)=>{
    return await commonAPI("POST",`${serverURL}/product`,reqbody)

}

export const addProductAPI=async()=>{
    return await commonAPI("GET",`${serverURL}/product`,"")
}

export const deleteproductAPI=async(id)=>{
    return await commonAPI("delete",`${serverURL}/product/${id}`)
}