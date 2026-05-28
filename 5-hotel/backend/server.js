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




// ROOM SCHEMA

const RoomSchema = new mongoose.Schema({
    roomNumber:Number,
    type:String,
    available:Boolean
});

const Room = mongoose.model("Room", RoomSchema);


// BOOKING SCHEMA

const BookingSchema = new mongoose.Schema({
    customerName:String,
    roomNumber:Number,
    payment:String
});

const Booking = mongoose.model("Booking", BookingSchema);


// ADD ROOM

app.post("/rooms", async (req,res)=>{

    const room = new Room(req.body);

    await room.save();

    res.send("Room Added");
});


// GET ROOMS

app.get("/rooms", async (req,res)=>{

    const rooms = await Room.find();

    res.json(rooms);
});


// BOOK ROOM

app.post("/book", async (req,res)=>{

    const booking = new Booking(req.body);

    await booking.save();

    await Room.updateOne(
        { roomNumber:req.body.roomNumber },
        { available:false }
    );

    res.send("Booking Confirmed");
});


// GET BOOKINGS

app.get("/book", async (req,res)=>{

    const bookings = await Booking.find();

    res.json(bookings);
});


app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});