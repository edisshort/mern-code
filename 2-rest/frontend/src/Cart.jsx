import axios from "axios";

function Cart() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const placeOrder = async () => {

        await axios.post("http://localhost:5000/orders", {
            items: cart,
            total: total
        });

        localStorage.removeItem("cart");

        alert("Order Placed");
    };

    return (

        <div>

            <h2>Cart</h2>

            {
                cart.map((item, index) => (

                    <div key={index}>

                        <p>
                            {item.name} - ₹{item.price}
                        </p>

                    </div>
                ))
            }

            <h3>Total: ₹{total}</h3>

            <button onClick={placeOrder}>
                Place Order
            </button>

        </div>
    );
}

export default Cart;