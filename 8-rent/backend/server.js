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


// VEHICLE SCHEMA

const VehicleSchema = new mongoose.Schema({
    name:String,
    price:Number
});

const Vehicle = mongoose.model(
    "Vehicle",
    VehicleSchema
);


// RENTAL SCHEMA

const RentalSchema = new mongoose.Schema({
    customer:String,
    vehicle:String,
    days:Number,
    total:Number
});

const Rental = mongoose.model(
    "Rental",
    RentalSchema
);


// ADD VEHICLE

app.post("/vehicles", async(req,res)=>{

    const vehicle = new Vehicle(req.body);

    await vehicle.save();

    res.send("Vehicle Added");
});


// GET VEHICLES

app.get("/vehicles", async(req,res)=>{

    const vehicles = await Vehicle.find();

    res.json(vehicles);
});


// BOOK RENTAL

app.post("/rent", async(req,res)=>{

    const total =
        req.body.price * req.body.days;

    const rental = new Rental({
        customer:req.body.customer,
        vehicle:req.body.vehicle,
        days:req.body.days,
        total:total
    });

    await rental.save();

    res.send("Rental Booked");
});


// GET RENTALS

app.get("/rent", async(req,res)=>{

    const rentals = await Rental.find();

    res.json(rentals);
});


app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});