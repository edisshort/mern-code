import { useState } from "react";
import axios from "axios";

function App() {

  // Patient
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: ""
  });

  // Doctor
  const [doctor, setDoctor] = useState({
    name: "",
    specialization: ""
  });

  // Appointment
  const [appointment, setAppointment] = useState({
    patientName: "",
    doctorName: "",
    date: ""
  });

  // Billing
  const [bill, setBill] = useState({
    patientName: "",
    amount: ""
  });

  // Medical
  const [medical, setMedical] = useState({
    patientName: "",
    disease: "",
    treatment: ""
  });


  // FUNCTIONS

  const addPatient = async () => {
    await axios.post("http://localhost:5000/patients", patient);
    alert("Patient Added");
  };

  const addDoctor = async () => {
    await axios.post("http://localhost:5000/doctors", doctor);
    alert("Doctor Added");
  };

  const addAppointment = async () => {
    await axios.post("http://localhost:5000/appointments", appointment);
    alert("Appointment Booked");
  };

  const addBill = async () => {
    await axios.post("http://localhost:5000/billing", bill);
    alert("Bill Added");
  };

  const addMedical = async () => {
    await axios.post("http://localhost:5000/medical", medical);
    alert("Medical Record Added");
  };


  return (
    <div style={{padding:"20px"}}>

      <h1>Hospital Management System</h1>

      {/* PATIENT */}

      <h2>Patient Registration</h2>

      <input placeholder="Name"
        onChange={(e)=>setPatient({...patient,name:e.target.value})}
      />

      <input placeholder="Age"
        onChange={(e)=>setPatient({...patient,age:e.target.value})}
      />

      <input placeholder="Gender"
        onChange={(e)=>setPatient({...patient,gender:e.target.value})}
      />

      <button onClick={addPatient}>Add Patient</button>

      <hr />


      {/* DOCTOR */}

      <h2>Doctor Scheduling</h2>

      <input placeholder="Doctor Name"
        onChange={(e)=>setDoctor({...doctor,name:e.target.value})}
      />

      <input placeholder="Specialization"
        onChange={(e)=>setDoctor({...doctor,specialization:e.target.value})}
      />

      <button onClick={addDoctor}>Add Doctor</button>

      <hr />


      {/* APPOINTMENT */}

      <h2>Appointment Booking</h2>

      <input placeholder="Patient Name"
        onChange={(e)=>setAppointment({...appointment,patientName:e.target.value})}
      />

      <input placeholder="Doctor Name"
        onChange={(e)=>setAppointment({...appointment,doctorName:e.target.value})}
      />

      <input type="date"
        onChange={(e)=>setAppointment({...appointment,date:e.target.value})}
      />

      <button onClick={addAppointment}>Book Appointment</button>

      <hr />


      {/* BILLING */}

      <h2>Billing</h2>

      <input placeholder="Patient Name"
        onChange={(e)=>setBill({...bill,patientName:e.target.value})}
      />

      <input placeholder="Amount"
        onChange={(e)=>setBill({...bill,amount:e.target.value})}
      />

      <button onClick={addBill}>Generate Bill</button>

      <hr />


      {/* MEDICAL RECORD */}

      <h2>Medical Records</h2>

      <input placeholder="Patient Name"
        onChange={(e)=>setMedical({...medical,patientName:e.target.value})}
      />

      <input placeholder="Disease"
        onChange={(e)=>setMedical({...medical,disease:e.target.value})}
      />

      <input placeholder="Treatment"
        onChange={(e)=>setMedical({...medical,treatment:e.target.value})}
      />

      <button onClick={addMedical}>Save Record</button>

    </div>
  );
}

export default App;