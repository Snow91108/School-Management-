require("dotenv").config();       //load .env

const express=require("express");
const mongoose= require("mongoose");

const app= express();
app.use(express.json());             //parse Json request bodies

//connect to MongoDB
mongoose.connect(process.env.Mongo_URI)
.then(()=> console.log("MongoDB Connected")
.catch(err=>console.console.error("MongoDB connection error:", err))
)

// Register route files
const studentRoutes =require("./students");
const teacherRoutes =require("./teachers");

app.use("/students",studentRoutes);
app.use("/teachers",teacherRoutes)

//Basic root route 
app.get("/",(req, res)=>{
    res.send("School Management API is running")
})

const PORT=process.env.port || 3000;
app.listen(PORT,()=>console.log(`server running on port ${PORT}`));