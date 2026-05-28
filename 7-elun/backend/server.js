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


// COURSE SCHEMA

const CourseSchema = new mongoose.Schema({
    title:String,
    video:String,
    quiz:String
});

const Course = mongoose.model("Course", CourseSchema);


// ENROLLMENT SCHEMA

const EnrollmentSchema = new mongoose.Schema({
    studentName:String,
    courseName:String,
    progress:String
});

const Enrollment = mongoose.model(
    "Enrollment",
    EnrollmentSchema
);


// ADD COURSE

app.post("/courses", async(req,res)=>{

    const course = new Course(req.body);

    await course.save();

    res.send("Course Added");
});


// GET COURSES

app.get("/courses", async(req,res)=>{

    const courses = await Course.find();

    res.json(courses);
});


// ENROLL COURSE

app.post("/enroll", async(req,res)=>{

    const enroll = new Enrollment(req.body);

    await enroll.save();

    res.send("Enrollment Successful");
});


// GET ENROLLMENTS

app.get("/enroll", async(req,res)=>{

    const data = await Enrollment.find();

    res.json(data);
});


app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});