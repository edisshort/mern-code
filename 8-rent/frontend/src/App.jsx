import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [vehicle,setVehicle] = useState({
    name:"",
    price:""
  });

  const [vehicles,setVehicles] = useState([]);

  const [rental,setRental] = useState({
    customer:"",
    vehicle:"",
    price:"",
    days:""
  });

  const [rentals,setRentals] = useState([]);

  useEffect(()=>{

    getVehicles();
    getRentals();

  },[]);


  // GET VEHICLES

  const getVehicles = async()=>{

    const res = await axios.get(
      "http://localhost:5000/vehicles"
    );

    setVehicles(res.data);
  };


  // ADD VEHICLE

  const addVehicle = async()=>{

    await axios.post(
      "http://localhost:5000/vehicles",
      vehicle
    );

    alert("Vehicle Added");

    getVehicles();
  };


  // BOOK RENTAL

  const bookRental = async()=>{

    await axios.post(
      "http://localhost:5000/rent",
      rental
    );

    alert("Rental Booked");

    getRentals();
  };


  // GET RENTALS

  const getRentals = async()=>{

    const res = await axios.get(
      "http://localhost:5000/rent"
    );

    setRentals(res.data);
  };


  return (

    <div
    style={{
      padding:"20px",
      minHeight:"100vh"
    }}
    >

      <h1>Vehicle Rental System</h1>

      {/* ADD VEHICLE */}

      <h2>Add Vehicle</h2>

      <input
      placeholder="Vehicle Name"
      onChange={(e)=>setVehicle({
        ...vehicle,
        name:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Price Per Day"
      onChange={(e)=>setVehicle({
        ...vehicle,
        price:e.target.value
      })}
      />

      <br /><br />

      <button onClick={addVehicle}>
        Add Vehicle
      </button>

      <hr />


      {/* VEHICLE LIST */}

      <h2>Available Vehicles</h2>

      {
        vehicles.map((v)=>(

          <div key={v._id}>

            <h3>{v.name}</h3>

            <p>₹{v.price} per day</p>

            <hr />

          </div>
        ))
      }


      {/* RENTAL */}

      <h2>Book Rental</h2>

      <input
      placeholder="Customer Name"
      onChange={(e)=>setRental({
        ...rental,
        customer:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Vehicle Name"
      onChange={(e)=>setRental({
        ...rental,
        vehicle:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Price Per Day"
      onChange={(e)=>setRental({
        ...rental,
        price:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Days"
      onChange={(e)=>setRental({
        ...rental,
        days:e.target.value
      })}
      />

      <br /><br />

      <button onClick={bookRental}>
        Book Rental
      </button>

      <hr />


      {/* RENTALS */}

      <h2>Rental Details</h2>

      {
        rentals.map((r)=>(

          <div key={r._id}>

            <h3>{r.customer}</h3>

            <p>{r.vehicle}</p>

            <p>Days: {r.days}</p>

            <p>Total: ₹{r.total}</p>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default App;