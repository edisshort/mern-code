import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [rooms,setRooms] = useState([]);

  const [room,setRoom] = useState({
    roomNumber:"",
    type:"",
    available:true
  });

  const [booking,setBooking] = useState({
    customerName:"",
    roomNumber:"",
    payment:""
  });

  useEffect(()=>{

    getRooms();

  },[]);


  const getRooms = async ()=>{

    const res = await axios.get(
      "http://localhost:5000/rooms"
    );

    setRooms(res.data);
  };


  const addRoom = async ()=>{

    await axios.post(
      "http://localhost:5000/rooms",
      room
    );

    alert("Room Added");

    getRooms();
  };


  const bookRoom = async ()=>{

    await axios.post(
      "http://localhost:5000/book",
      booking
    );

    alert("Booking Confirmed");

    getRooms();
  };


  return (

    <div
    style={{
      padding:"20px",
      backgroundColor:"#dcfce7",
      minHeight:"100vh"
    }}
    >

      <h1>Hotel Room Booking System</h1>

      {/* ADMIN */}

      <h2>Add Room</h2>

      <input
      placeholder="Room Number"
      onChange={(e)=>setRoom({
        ...room,
        roomNumber:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Type"
      onChange={(e)=>setRoom({
        ...room,
        type:e.target.value
      })}
      />

      <br /><br />

      <button onClick={addRoom}>
        Add Room
      </button>

      <hr />


      {/* ROOMS */}

      <h2>Available Rooms</h2>

      {
        rooms.map((r)=>(

          <div key={r._id}>

            <h3>Room {r.roomNumber}</h3>

            <p>{r.type}</p>

            <p>
              {
                r.available
                ? "Available"
                : "Booked"
              }
            </p>

            <hr />

          </div>
        ))
      }


      {/* BOOKING */}

      <h2>Book Room</h2>

      <input
      placeholder="Customer Name"
      onChange={(e)=>setBooking({
        ...booking,
        customerName:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Room Number"
      onChange={(e)=>setBooking({
        ...booking,
        roomNumber:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Payment"
      onChange={(e)=>setBooking({
        ...booking,
        payment:e.target.value
      })}
      />

      <br /><br />

      <button onClick={bookRoom}>
        Book Room
      </button>

    </div>
  );
}

export default App;