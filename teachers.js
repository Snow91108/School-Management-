import express from "express"
import mongoose from "mongoose";;
const router = express.Router();
const { model, models, Schema } = mongoose; // ✅ import model & models


//Teacher Schema 
const teacherSchema=new mongoose.Schema({
    name:{type: String, required: true},
    subject:String,
    contect:String
},
{timestamps:true});

const Teacher= mongoose.models.Teacher|| mongoose.model("Teacher",teacherSchema);

//Create
router.post("/",async (req, res)=>{
    try{
        const teacher =new Teacher(req.body);
        await teacher.save();
        res.status(201).send(teacher);
    }catch(err){
        res.status(404).send({error: err.message});
    }
});

//Read all
router.get("/",async(req,res)=>{
    const teachers= await Teacher.find();
    res.send(teachers);
});

//Read one by ID
router.get("/",async(req,res)=>{
    try {
        const teacher = await Teacher.findById(req.params.id)
        if(!teacher)return res.status(404).send({message:"Teacher not found"});
        res.send(teacher);
        } catch (err) {
        res.status(404).send({error: "Invalid ID"})
    }
});

//UpDate
router.put("/",async(req, res)=>{
    try {
        const teacher =await Teacher.findByIdAndUpdate(req.params.id)
        if(!teacher)return res.status(404).send({message:"Teacher not found"});
        res.send(teacher);
    } catch (err) {
        res.status(404).send({error:"Invalid ID or Date"})
    }
});

//Delete

router.delete("/",async(req,res)=>{
    try {
        const teacher= await Teacher.findByIdAndDelete(req.params.id);
        if(!teacher) return res.status(404).send({message:"Teacher not found"});
        res.send({message:"Teacher deleted"});
    } catch (err) {
        res.status(404).send({error:"Invalid ID"});
    }
});


export default router;