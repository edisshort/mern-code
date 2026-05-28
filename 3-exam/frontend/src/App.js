import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Teacher from "./Teacher";
import Student from "./Student";
import Results from "./Results";

function App() {

  return (

    <BrowserRouter>

      <div
        style={{
          padding:"20px",
          backgroundColor:"#dbeafe",
          minHeight:"100vh"
        }}
      >

        <h1>Online Examination System</h1>

        <Link to="/">Teacher</Link> |
        <Link to="/student"> Student</Link> |
        <Link to="/results"> Results</Link>

        <Routes>

          <Route path="/" element={<Teacher />} />
          <Route path="/student" element={<Student />} />
          <Route path="/results" element={<Results />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;