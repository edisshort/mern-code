import axios from "axios";
import { useEffect, useState } from "react";

function Student() {

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [name, setName] = useState("");

    useEffect(() => {

        axios.get("http://localhost:5000/questions")
        .then((res) => setQuestions(res.data));

    }, []);

    const submitExam = async () => {

        let score = 0;

        questions.forEach((q) => {

            if (answers[q._id] === q.answer) {
                score++;
            }
        });

        await axios.post("http://localhost:5000/results", {
            studentName: name,
            score: score
        });

        alert("Exam Submitted. Score: " + score);
    };

    return (

        <div>

            <h2>Attend Exam</h2>

            <input
            placeholder="Student Name"
            onChange={(e)=>setName(e.target.value)}
            />

            <br /><br />

            {
                questions.map((q) => (

                    <div key={q._id}>

                        <h3>{q.question}</h3>

                        <input type="radio"
                        name={q._id}
                        value={q.option1}
                        onChange={(e)=>setAnswers({
                            ...answers,
                            [q._id]:e.target.value
                        })}
                        />
                        {q.option1}

                        <br />

                        <input type="radio"
                        name={q._id}
                        value={q.option2}
                        onChange={(e)=>setAnswers({
                            ...answers,
                            [q._id]:e.target.value
                        })}
                        />
                        {q.option2}

                        <br />

                        <input type="radio"
                        name={q._id}
                        value={q.option3}
                        onChange={(e)=>setAnswers({
                            ...answers,
                            [q._id]:e.target.value
                        })}
                        />
                        {q.option3}

                        <br />

                        <input type="radio"
                        name={q._id}
                        value={q.option4}
                        onChange={(e)=>setAnswers({
                            ...answers,
                            [q._id]:e.target.value
                        })}
                        />
                        {q.option4}

                        <hr />

                    </div>
                ))
            }

            <button onClick={submitExam}>
                Submit Exam
            </button>

        </div>
    );
}

export default Student;