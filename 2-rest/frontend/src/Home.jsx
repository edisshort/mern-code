import axios from "axios";
import { useEffect, useState } from "react";

function Home() {

    const [menu, setMenu] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/menu")
        .then((res) => setMenu(res.data));

    }, []);

    const addToCart = (item) => {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(item);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added to Cart");
    };

    return (

        <div>

            <h2>Menu</h2>

            {
                menu.map((item) => (

                    <div key={item.id}>

                        <h3>{item.name}</h3>

                        <p>₹{item.price}</p>

                        <button onClick={() => addToCart(item)}>
                            Add to Cart
                        </button>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Home;