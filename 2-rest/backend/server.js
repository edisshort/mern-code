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


// MENU DATA

const menu = [
    { id: 1, name: "Pizza", price: 200 },
    { id: 2, name: "Burger", price: 120 },
    { id: 3, name: "Pasta", price: 180 }
];


// ORDER SCHEMA

const OrderSchema = new mongoose.Schema({
    items: Array,
    total: Number,
    status: String
});

const Order = mongoose.model("Order", OrderSchema);


// GET MENU

app.get("/menu", (req, res) => {
    res.json(menu);
});


// PLACE ORDER

app.post("/orders", async (req, res) => {

    const order = new Order({
        items: req.body.items,
        total: req.body.total,
        status: "Preparing"
    });

    await order.save();

    res.send("Order Placed");
});


// GET ORDERS

app.get("/orders", async (req, res) => {

    const orders = await Order.find();

    res.json(orders);
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});