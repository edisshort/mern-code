const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
process.env.MONGO_URI
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// LOGIN

app.post("/login",(req,res)=>{

    const { username,password } = req.body;

    if(username==="admin" && password==="admin"){
        res.json({ message:"Login Success" });
    }
    else{
        res.json({ message:"Invalid Credentials" });
    }
});


// JOB SCHEMA

const JobSchema = new mongoose.Schema({
    title:String,
    company:String
});

const Job = mongoose.model("Job", JobSchema);


// APPLICANT SCHEMA

const ApplicantSchema = new mongoose.Schema({
    name:String,
    email:String,
    resume:String,
    job:String
});

const Applicant = mongoose.model(
    "Applicant",
    ApplicantSchema
);


// POST JOB

app.post("/jobs", async(req,res)=>{

    const job = new Job(req.body);

    await job.save();

    res.send("Job Posted");
});


// GET JOBS

app.get("/jobs", async(req,res)=>{

    const jobs = await Job.find();

    res.json(jobs);
});


// APPLY JOB

app.post("/apply", async(req,res)=>{

    const applicant = new Applicant(req.body);

    await applicant.save();

    res.send("Application Submitted");
});


// GET APPLICANTS

app.get("/apply", async(req,res)=>{

    const applicants = await Applicant.find();

    res.json(applicants);
});


app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});