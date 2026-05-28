import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import Cart from "./Cart";
import Orders from "./Orders";

function App() {

  return (

    <BrowserRouter>

      <div style={{padding:"20px"}}>

        <h1>Restaurant Ordering App</h1>

        <Link to="/">Home</Link> |
        <Link to="/cart"> Cart</Link> |
        <Link to="/orders"> Orders</Link>

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;