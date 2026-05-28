const mongoose = require('mongoose');

const BookingSchema = mongoose.Schema({

    movieName: {
        type: String,
        required: true
    },

    userName: {
        type: String,
        required: true
    },

    seatNumber: {
        type: String,
        required: true
    },

    paymentStatus: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', BookingSchema);