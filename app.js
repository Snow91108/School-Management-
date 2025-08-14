import dotenv from "dotenv";       //load .env
dotenv.config();

import mongoose from "mongoose"; //MongoDB ODM

import express, { json } from "express";
import { connect } from "mongoose";

const app= express();
app.use(json());             //parse Json request bodies


//connect to MongoDB
connect(`${process.env.MONGODB_URI}`) // Make sure your .env file has MONGODB_URI set to the full connection string
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Register route files
import studentRoutes from "./students.js";
import teacherRoutes from "./teachers.js";

app.use("/students",studentRoutes);
app.use("/teachers",teacherRoutes)

//Basic root route 
app.get("/",(req, res)=>{
    res.send("School Management API is running")
})

const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>console.log(`server running on port ${PORT}`));