require("dotenv").config();       //load .env

const mongoose = require("mongoose");

import express, { json } from "express";
import { connect } from "mongoose";

const app= express();
app.use(json());             //parse Json request bodies

//connect to MongoDB
connect(process.env.Mongo_URI)
.then(()=> console.log("MongoDB Connected")
.catch(err=>console.console.error("MongoDB connection error:", err))
)

// Register route files
import studentRoutes from "./students";
import teacherRoutes from "./teachers";

app.use("/students",studentRoutes);
app.use("/teachers",teacherRoutes)

//Basic root route 
app.get("/",(req, res)=>{
    res.send("School Management API is running")
})

const PORT=process.env.port || 3000;
app.listen(PORT,()=>console.log(`server running on port ${PORT}`));