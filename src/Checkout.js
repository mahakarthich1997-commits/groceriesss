
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const API_URL = "https://groceriess.onrender.com/orders";

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    const newOrder = {
      customerName: name,
      phone: phone,
      address: address,
      items: cart,
      total: total,
      status: "Pending",
      date: new Date().toISOString()
    };

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newOrder)
      });

      if (!response.ok) {
        throw new Error("Order failed");
      }

      const savedOrder = await response.json();

      clearCart();

      alert(`Order Placed Successfully! Order ID: ${savedOrder.id}`);

      navigate("/orders");

    } catch (err) {
      setError("Unable to place order. Try again!");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">

      <h1>Checkout 🛒</h1>

      <div className="checkout-layout">

        <form className="checkout-form" onSubmit={handleSubmit}>

          <h2>Customer Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter 10 digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your full address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </form>

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <hr />

          <h3>Total: ₹{total}</h3>

        </div>

      </div>

    </div>
  );
}

export default Checkout;
