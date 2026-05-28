const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const Booking = require('./BookingModel');

const app = express();

app.use(cors());
app.use(express.json());


// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));



// =========================================
// GET ALL BOOKINGS
// =========================================

app.get('/bookings', async (req, res) => {

    const bookings = await Booking.find();

    res.json(bookings);

});



// =========================================
// ADD BOOKING
// =========================================

app.post('/bookings', async (req, res) => {

    const {
        movieName,
        userName,
        seatNumber,
        paymentStatus
    } = req.body;

    const booking = new Booking({
        movieName,
        userName,
        seatNumber,
        paymentStatus
    });

    await booking.save();

    res.json({
        message: 'Ticket Booked Successfully'
    });

});



// =========================================
// DELETE BOOKING
// =========================================

app.delete('/bookings/:id', async (req, res) => {

    await Booking.findByIdAndDelete(req.params.id);

    res.json({
        message: 'Booking Deleted'
    });

});



app.listen(5000, () => {
    console.log('Server running on port 5000');
});