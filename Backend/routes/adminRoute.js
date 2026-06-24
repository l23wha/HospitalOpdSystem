
import express from 'express'

import { addDoctor } from '../controllers/adminController.js';

import upload from '../middlewares/multer.js';

const addminRouter=express.Router();

addminRouter.post('/add-doctor', (req,res)=>{
    console.log("route hit");
    res.json({ success:true });
});

export default addminRouter;