import axios from "axios";
import { useEffect, useState } from "react";

function Events() {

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

    return (

        <div>

            <h2>Events</h2>

            {
                events.map((e)=>(

                    <div key={e._id}>

                        <h3>{e.name}</h3>

                        <p>{e.date}</p>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Events;