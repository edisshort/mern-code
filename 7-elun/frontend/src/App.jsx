import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [course,setCourse] = useState({
    title:"",
    video:"",
    quiz:""
  });

  const [courses,setCourses] = useState([]);

  const [enroll,setEnroll] = useState({
    studentName:"",
    courseName:"",
    progress:"0%"
  });

  const [enrollments,setEnrollments] = useState([]);

  useEffect(()=>{

    getCourses();
    getEnrollments();

  },[]);


  // GET COURSES

  const getCourses = async()=>{

    const res = await axios.get(
      "http://localhost:5000/courses"
    );

    setCourses(res.data);
  };


  // ADD COURSE

  const addCourse = async()=>{

    await axios.post(
      "http://localhost:5000/courses",
      course
    );

    alert("Course Added");

    getCourses();
  };


  // ENROLL COURSE

  const enrollCourse = async()=>{

    await axios.post(
      "http://localhost:5000/enroll",
      enroll
    );

    alert("Enrollment Successful");

    getEnrollments();
  };


  // GET ENROLLMENTS

  const getEnrollments = async()=>{

    const res = await axios.get(
      "http://localhost:5000/enroll"
    );

    setEnrollments(res.data);
  };


  return (

    <div
    style={{
      padding:"20px",
      minHeight:"100vh"
    }}
    >

      <h1>E-Learning Platform</h1>

      {/* ADD COURSE */}

      <h2>Add Course</h2>

      <input
      placeholder="Course Title"
      onChange={(e)=>setCourse({
        ...course,
        title:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Video Link"
      onChange={(e)=>setCourse({
        ...course,
        video:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Quiz Name"
      onChange={(e)=>setCourse({
        ...course,
        quiz:e.target.value
      })}
      />

      <br /><br />

      <button onClick={addCourse}>
        Add Course
      </button>

      <hr />


      {/* COURSE LIST */}

      <h2>Courses</h2>

      {
        courses.map((c)=>(

          <div key={c._id}>

            <h3>{c.title}</h3>

            <p>Video: {c.video}</p>

            <p>Quiz: {c.quiz}</p>

            <hr />

          </div>
        ))
      }


      {/* ENROLL */}

      <h2>Student Enrollment</h2>

      <input
      placeholder="Student Name"
      onChange={(e)=>setEnroll({
        ...enroll,
        studentName:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Course Name"
      onChange={(e)=>setEnroll({
        ...enroll,
        courseName:e.target.value
      })}
      />

      <br /><br />

      <button onClick={enrollCourse}>
        Enroll
      </button>

      <hr />


      {/* PROGRESS */}

      <h2>Progress Tracking</h2>

      {
        enrollments.map((e)=>(

          <div key={e._id}>

            <h3>{e.studentName}</h3>

            <p>{e.courseName}</p>

            <p>Progress: {e.progress}</p>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default App;