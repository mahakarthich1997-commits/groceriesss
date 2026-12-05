
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3500/orders";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data);

    } catch (err) {
      setError("Unable to load orders. Check JSON Server!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // DELETE ORDER
  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setOrders((prevOrders) =>
        prevOrders.filter((order) => order.id !== id)
      );

    } catch (err) {
      setError("Unable to delete order!");
    }
  };

  if (loading) {
    return <h2 className="orders-message">Loading Orders...</h2>;
  }

  return (
    <div className="orders-container">

      <h1>My Orders 📦</h1>

      {error && <p className="error-message">{error}</p>}

      {orders.length === 0 ? (

        <div className="empty-orders">
          <h2>No Orders Found!</h2>
          <p>Your orders will appear here.</p>
        </div>

      ) : (

        orders.map((order) => (

          <div className="order-card" key={order.id}>

            <div className="order-header">
              <h2>Order #{order.id}</h2>
              <span className="order-status">
                {order.status}
              </span>
            </div>

            <p><strong>Customer:</strong> {order.customerName}</p>
            <p><strong>Phone:</strong> {order.phone}</p>
            <p><strong>Address:</strong> {order.address}</p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.date).toLocaleString()}
            </p>

            <h3>Products</h3>

            {order.items.map((item) => (
              <div className="order-product" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <div className="order-footer">
              <h2>Total: ₹{order.total}</h2>

              <button
                className="delete-btn"
                onClick={() => deleteOrder(order.id)}
              >
                Delete Order
              </button>
            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Orders;
