import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {

  // STATES
  const [movieName, setMovieName] = useState('');
  const [userName, setUserName] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  const [bookings, setBookings] = useState([]);


  // =========================================
  // FETCH BOOKINGS
  // =========================================

  const fetchBookings = async () => {

    const res = await axios.get('http://localhost:5000/bookings');

    setBookings(res.data);

  };


  // =========================================
  // ADD BOOKING
  // =========================================

  const addBooking = async () => {

    await axios.post('http://localhost:5000/bookings', {
      movieName,
      userName,
      seatNumber,
      paymentStatus
    });

    fetchBookings();

    setMovieName('');
    setUserName('');
    setSeatNumber('');
    setPaymentStatus('');

  };


  // =========================================
  // DELETE BOOKING
  // =========================================

  const deleteBooking = async (id) => {

    await axios.delete(`http://localhost:5000/bookings/${id}`);

    fetchBookings();

  };


  // =========================================
  // PAGE LOAD
  // =========================================

  useEffect(() => {
    fetchBookings();
  }, []);



  return (
    <div style={{ padding: '20px' }}>

      <h1>Movie Ticket Booking System</h1>

      <hr />



      {/* MOVIE INPUT */}

      <input
        type="text"
        placeholder="Movie Name"
        value={movieName}
        onChange={(e) => setMovieName(e.target.value)}
      />

      <br /><br />



      {/* USER INPUT */}

      <input
        type="text"
        placeholder="User Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      <br /><br />



      {/* SEAT INPUT */}

      <input
        type="text"
        placeholder="Seat Number"
        value={seatNumber}
        onChange={(e) => setSeatNumber(e.target.value)}
      />

      <br /><br />



      {/* PAYMENT STATUS */}

      <select
        value={paymentStatus}
        onChange={(e) => setPaymentStatus(e.target.value)}
      >

        <option value="">Select Payment</option>

        <option value="Paid">Paid</option>

        <option value="Pending">Pending</option>

      </select>

      <br /><br />



      {/* BOOK BUTTON */}

      <button onClick={addBooking}>
        Book Ticket
      </button>

      <hr />



      {/* BOOKING HISTORY */}

      <h2>Booking History</h2>

      {
        bookings.map((booking) => (

          <div
            key={booking._id}
            style={{
              border: '1px solid black',
              padding: '10px',
              marginBottom: '10px'
            }}
          >

            <h3>{booking.movieName}</h3>

            <p>User: {booking.userName}</p>

            <p>Seat: {booking.seatNumber}</p>

            <p>Payment: {booking.paymentStatus}</p>

            <button onClick={() => deleteBooking(booking._id)}>
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}

export default App;