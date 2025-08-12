const express=require("express");
const mongoose=require("mongoose");
const route=express.Router();


//Student Schema
const studentSchema= new mongoose.Schema({
    name:{type:string, required:true},
    class: String,
    regNo: Number
},
{timestamps: true});

const Student =mongoose.models.Student ||mongoose.model("Student",studentSchema);


//Create
route.post("/", async(req, res)=>{
    try{
        const student= new Student(req.body);
        await student.save();
        res.status(201).send(student);
    }catch(err){
        res.status(404).send({error: err.message});
    }
});



