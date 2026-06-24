
 import express from 'express';
 import cors from 'cors'
 import 'dotenv/config'

 import connectDB from './config/mongodb.js';

 import connectCloudinary from './config/cloudinary.js';
import addminRouter from './routes/adminRoute.js';


 const app=express();
 const port=process.env.PORT||4000;

 connectDB();
 connectCloudinary();

 //middlewares

 app.use(express.json());
 app.use(cors());


 //api end points
 app.use('/api/admin',addminRouter);
 //localhost:4000/api/admin/

 app.get('/',(req,res)=>{
     res.send('API worKING Great')
 });


app.listen(port,()=>{
     console.log("Server started",port);
     
})