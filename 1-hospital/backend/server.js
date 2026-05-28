const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://harshsolanki2203_db_user:EUIzqWufgi69Zm43@cluster0.9tovkh2.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// ---------------- PATIENT ----------------

const PatientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String
});

const Patient = mongoose.model("Patient", PatientSchema);

app.post("/patients", async (req, res) => {
    const patient = new Patient(req.body);
    await patient.save();
    res.send("Patient Added");
});

app.get("/patients", async (req, res) => {
    const data = await Patient.find();
    res.json(data);
});


// ---------------- DOCTOR ----------------

const DoctorSchema = new mongoose.Schema({
    name: String,
    specialization: String
});

const Doctor = mongoose.model("Doctor", DoctorSchema);

app.post("/doctors", async (req, res) => {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.send("Doctor Added");
});

app.get("/doctors", async (req, res) => {
    const data = await Doctor.find();
    res.json(data);
});


// ---------------- APPOINTMENT ----------------

const AppointmentSchema = new mongoose.Schema({
    patientName: String,
    doctorName: String,
    date: String
});

const Appointment = mongoose.model("Appointment", AppointmentSchema);

app.post("/appointments", async (req, res) => {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.send("Appointment Booked");
});

app.get("/appointments", async (req, res) => {
    const data = await Appointment.find();
    res.json(data);
});


// ---------------- BILLING ----------------

const BillingSchema = new mongoose.Schema({
    patientName: String,
    amount: Number
});

const Billing = mongoose.model("Billing", BillingSchema);

app.post("/billing", async (req, res) => {
    const bill = new Billing(req.body);
    await bill.save();
    res.send("Bill Added");
});

app.get("/billing", async (req, res) => {
    const data = await Billing.find();
    res.json(data);
});


// ---------------- MEDICAL RECORD ----------------

const MedicalSchema = new mongoose.Schema({
    patientName: String,
    disease: String,
    treatment: String
});

const Medical = mongoose.model("Medical", MedicalSchema);

app.post("/medical", async (req, res) => {
    const record = new Medical(req.body);
    await record.save();
    res.send("Record Saved");
});

app.get("/medical", async (req, res) => {
    const data = await Medical.find();
    res.json(data);
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});