import { useState } from "react";
import axios from "axios";

function Teacher() {

    const [data, setData] = useState({
        question:"",
        option1:"",
        option2:"",
        option3:"",
        option4:"",
        answer:""
    });

    const addQuestion = async () => {

        await axios.post("http://localhost:5000/questions", data);

        alert("Question Added");
    };

    return (

        <div>

            <h2>Upload Questions</h2>

            <input placeholder="Question"
            onChange={(e)=>setData({...data,question:e.target.value})}
            />

            <br /><br />

            <input placeholder="Option 1"
            onChange={(e)=>setData({...data,option1:e.target.value})}
            />

            <br /><br />

            <input placeholder="Option 2"
            onChange={(e)=>setData({...data,option2:e.target.value})}
            />

            <br /><br />

            <input placeholder="Option 3"
            onChange={(e)=>setData({...data,option3:e.target.value})}
            />

            <br /><br />

            <input placeholder="Option 4"
            onChange={(e)=>setData({...data,option4:e.target.value})}
            />

            <br /><br />

            <input placeholder="Correct Answer"
            onChange={(e)=>setData({...data,answer:e.target.value})}
            />

            <br /><br />

            <button onClick={addQuestion}>
                Add Question
            </button>

        </div>
    );
}

export default Teacher;