import express from "express";
import mongoose from "mongoose";
const router = express.Router();
const { model, models, Schema } = mongoose; // ✅ import model & models



//Student Schema
const studentSchema= new mongoose.Schema({
    name:{type:String, required:true},
    class: String,
    regNo: Number
},
{timestamps: true});

const Student =models.Student ||model("Student",studentSchema);


//Create
router.post("/", async(req, res)=>{
    try{
        const student= new Student(req.body);
        await student.save();
        res.status(201).send(student);
    }catch(err){
        res.status(404).send({error: err.message});
    }
});


//Read all
router.get("/",async(req,res)=>{
    const students =await Student.find();
    res.send(students);
});

// Read one by id
router.get("/",async(req,res)=>{
    try {
        const student =await Student.findById(req.params.id);
        if(!student) return res.status(404).send({message:"Studen not found"});
        res.send(student);
    } catch (err) {
        res.status(404).send({error:"invalid ID"})
    }
});

//UpDate
router.put("/",async(req,res)=>{
    try {
        const student= await Student.findByIdAndUpdate(req.params.id,req.body,{new: true});
        if(!student) return res.status(404).send({message: "Student not found"});
        res.send(student);
    } catch (err) {
        res.status(400).send({error: "Invalid ID or data"});
    }
});

//Delete
router.delete("/:id", async(req,res)=>{
    try {
      const student =await Student.findByIdAndDelete(req.params.id);
      if(!student) return res.status(404).send({message:"Student not found"});
      res.send({message: "Student deleted successfully"});  
    } catch (err) {
        res.send(400).send({error:"Invalid ID"});
    }
});

export default router;

