import axios from "axios";
import { useEffect, useState } from "react";

function Results() {

    const [results, setResults] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/results")
        .then((res) => setResults(res.data));

    }, []);

    return (

        <div>

            <h2>Results</h2>

            {
                results.map((r, index) => (

                    <div key={index}>

                        <h3>{r.studentName}</h3>

                        <p>Score: {r.score}</p>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Results;