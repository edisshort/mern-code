import axios from "axios";
import { useEffect, useState } from "react";

function Admin() {

    const [event,setEvent] = useState({
        name:"",
        date:"",
        attendance:0
    });

    const [events,setEvents] = useState([]);

    useEffect(()=>{

        getEvents();

    },[]);

    const getEvents = async()=>{

        const res = await axios.get(
            "http://localhost:5000/events"
        );

        setEvents(res.data);
    };

    const addEvent = async()=>{

        await axios.post(
            "http://localhost:5000/events",
            event
        );

        alert("Event Added");

        getEvents();
    };

    return (

        <div>

            <h2>Admin Dashboard</h2>

            <input
            placeholder="Event Name"
            onChange={(e)=>setEvent({
                ...event,
                name:e.target.value
            })}
            />

            <br /><br />

            <input
            type="date"
            onChange={(e)=>setEvent({
                ...event,
                date:e.target.value
            })}
            />

            <br /><br />

            <button onClick={addEvent}>
                Add Event
            </button>

            <hr />

            {
                events.map((e)=>(

                    <div key={e._id}>

                        <h3>{e.name}</h3>

                        <p>Date: {e.date}</p>

                        <p>Attendance: {e.attendance}</p>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Admin;