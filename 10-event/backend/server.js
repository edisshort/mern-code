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


// EVENT SCHEMA

const EventSchema = new mongoose.Schema({
    name:String,
    date:String,
    attendance:Number
});

const Event = mongoose.model(
    "Event",
    EventSchema
);


// REGISTER SCHEMA

const RegisterSchema = new mongoose.Schema({
    student:String,
    event:String
});

const Register = mongoose.model(
    "Register",
    RegisterSchema
);


// ADD EVENT

app.post("/events", async(req,res)=>{

    const event = new Event(req.body);

    await event.save();

    res.send("Event Added");
});


// GET EVENTS

app.get("/events", async(req,res)=>{

    const events = await Event.find();

    res.json(events);
});


// REGISTER EVENT

app.post("/register", async(req,res)=>{

    const register = new Register(req.body);

    await register.save();

    await Event.updateOne(
        { name:req.body.event },
        { $inc:{ attendance:1 } }
    );

    res.send("Registration Successful");
});


// GET PARTICIPANTS

app.get("/register", async(req,res)=>{

    const data = await Register.find();

    res.json(data);
});


app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});