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


// QUESTION SCHEMA

const QuestionSchema = new mongoose.Schema({
    question: String,
    option1: String,
    option2: String,
    option3: String,
    option4: String,
    answer: String
});

const Question = mongoose.model("Question", QuestionSchema);


// RESULT SCHEMA

const ResultSchema = new mongoose.Schema({
    studentName: String,
    score: Number
});

const Result = mongoose.model("Result", ResultSchema);


// ADD QUESTION

app.post("/questions", async (req, res) => {

    const question = new Question(req.body);

    await question.save();

    res.send("Question Added");
});


// GET QUESTIONS

app.get("/questions", async (req, res) => {

    const questions = await Question.find();

    res.json(questions);
});


// SAVE RESULT

app.post("/results", async (req, res) => {

    const result = new Result(req.body);

    await result.save();

    res.send("Result Saved");
});


// GET RESULTS

app.get("/results", async (req, res) => {

    const results = await Result.find();

    res.json(results);
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});