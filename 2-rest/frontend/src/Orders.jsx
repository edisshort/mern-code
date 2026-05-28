import axios from "axios";
import { useEffect, useState } from "react";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/orders")
        .then((res) => setOrders(res.data));

    }, []);

    return (

        <div>

            <h2>Orders</h2>

            {
                orders.map((order, index) => (

                    <div key={index}>

                        <p>Total: ₹{order.total}</p>

                        <p>Status: {order.status}</p>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Orders;
