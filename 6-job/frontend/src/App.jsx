import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  // LOGIN

  const [login,setLogin] = useState({
    username:"",
    password:""
  });

  // JOB

  const [job,setJob] = useState({
    title:"",
    company:""
  });

  // APPLICANT

  const [applicant,setApplicant] = useState({
    name:"",
    email:"",
    resume:"",
    job:""
  });

  const [jobs,setJobs] = useState([]);

  useEffect(()=>{

    getJobs();

  },[]);


  // LOGIN

  const loginUser = async()=>{

    const res = await axios.post(
      "http://localhost:5000/login",
      login
    );

    alert(res.data.message);
  };


  // GET JOBS

  const getJobs = async()=>{

    const res = await axios.get(
      "http://localhost:5000/jobs"
    );

    setJobs(res.data);
  };


  // POST JOB

  const postJob = async()=>{

    await axios.post(
      "http://localhost:5000/jobs",
      job
    );

    alert("Job Posted");

    getJobs();
  };


  // APPLY JOB

  const applyJob = async()=>{

    await axios.post(
      "http://localhost:5000/apply",
      applicant
    );

    alert("Application Submitted");
  };


  return (

    <div
    style={{
      padding:"20px",
      minHeight:"100vh"
    }}
    >

      <h1>Job Portal Application</h1>

      {/* LOGIN */}

      <h2>Login</h2>

      <input
      placeholder="Username"
      onChange={(e)=>setLogin({
        ...login,
        username:e.target.value
      })}
      />

      <br /><br />

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setLogin({
        ...login,
        password:e.target.value
      })}
      />

      <br /><br />

      <button onClick={loginUser}>
        Login
      </button>

      <hr />


      {/* POST JOB */}

      <h2>Post Job</h2>

      <input
      placeholder="Job Title"
      onChange={(e)=>setJob({
        ...job,
        title:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Company"
      onChange={(e)=>setJob({
        ...job,
        company:e.target.value
      })}
      />

      <br /><br />

      <button onClick={postJob}>
        Post Job
      </button>

      <hr />


      {/* JOB LIST */}

      <h2>Available Jobs</h2>

      {
        jobs.map((j)=>(

          <div key={j._id}>

            <h3>{j.title}</h3>

            <p>{j.company}</p>

            <hr />

          </div>
        ))
      }


      {/* APPLY JOB */}

      <h2>Apply Job</h2>

      <input
      placeholder="Name"
      onChange={(e)=>setApplicant({
        ...applicant,
        name:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Email"
      onChange={(e)=>setApplicant({
        ...applicant,
        email:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Resume Link"
      onChange={(e)=>setApplicant({
        ...applicant,
        resume:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Job Name"
      onChange={(e)=>setApplicant({
        ...applicant,
        job:e.target.value
      })}
      />

      <br /><br />

      <button onClick={applyJob}>
        Apply
      </button>

    </div>
  );
}

export default App;