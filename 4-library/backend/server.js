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


// LOGIN

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if(username === "admin" && password === "admin") {
        res.json({ message: "Login Success" });
    }
    else {
        res.json({ message: "Invalid Credentials" });
    }
});


// BOOK SCHEMA

const BookSchema = new mongoose.Schema({
    title: String,
    author: String
});

const Book = mongoose.model("Book", BookSchema);


// ISSUE SCHEMA

const IssueSchema = new mongoose.Schema({
    studentName: String,
    bookName: String,
    returnDate: String
});

const Issue = mongoose.model("Issue", IssueSchema);


// ADD BOOK

app.post("/books", async (req, res) => {

    const book = new Book(req.body);

    await book.save();

    res.send("Book Added");
});


// GET BOOKS

app.get("/books", async (req, res) => {

    const books = await Book.find();

    res.json(books);
});


// UPDATE BOOK

app.put("/books/:id", async (req, res) => {

    await Book.findByIdAndUpdate(req.params.id, req.body);

    res.send("Book Updated");
});


// ISSUE BOOK

app.post("/issue", async (req, res) => {

    const issue = new Issue(req.body);

    await issue.save();

    res.send("Book Issued");
});


// GET ISSUED BOOKS

app.get("/issue", async (req, res) => {

    const data = await Issue.find();

    res.json(data);
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});