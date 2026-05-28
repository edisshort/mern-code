import axios from "axios";
import { useState } from "react";

function Register() {

    const [data,setData] = useState({
        student:"",
        event:""
    });

    const registerEvent = async()=>{

        await axios.post(
            "http://localhost:5000/register",
            data
        );

        alert("Registered Successfully");
    };

    return (

        <div>

            <h2>Register Event</h2>

            <input
            placeholder="Student Name"
            onChange={(e)=>setData({
                ...data,
                student:e.target.value
            })}
            />

            <br /><br />

            <input
            placeholder="Event Name"
            onChange={(e)=>setData({
                ...data,
                event:e.target.value
            })}
            />

            <br /><br />

            <button onClick={registerEvent}>
                Register
            </button>

        </div>
    );
}

export default Register;