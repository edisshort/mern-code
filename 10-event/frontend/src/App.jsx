import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Events from "./Events";
import Register from "./Register";
import Admin from "./Admin";

function App() {

  return (

    <BrowserRouter>

      <div
      style={{
        padding:"20px",
        minHeight:"100vh"
      }}
      >

        <h1>College Event Management</h1>

        <Link to="/">Events</Link> |
        <Link to="/register"> Register</Link> |
        <Link to="/admin"> Admin</Link>

        <Routes>

          <Route path="/" element={<Events />} />

          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={<Admin />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;