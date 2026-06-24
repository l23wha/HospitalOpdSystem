import {v2 as cloudinary } from 'cloudinary'

const connectCloudinary =async()=>{
      cloudinary.config({
         cloud_name:process.env.CLOUDiNARY_NAME,
         api_key:process.env.CLOUDiNARY_API_KEY,
         api_secret:process.env.CLOUDiNARY_SECRET_KEY
      })
}

 export default connectCloudinary;