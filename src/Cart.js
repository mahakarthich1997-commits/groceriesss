
import { Link } from "react-router-dom";


function Cart({ cart, deleteCart, increase, decrease }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty 😔</h2>
          <p>Add some fresh products to your cart.</p>

          <Link to="/products">
            <button className="shop-btn">
              Shop Now
            </button>
          </Link>
        </div>

      ) : (

        <>

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Subtotal: ₹{item.price * item.quantity}</p>
              </div>

              <div className="quantity-controls">

                <button onClick={() => decrease(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => increase(item.id)}>
                  +
                </button>

              </div>

              <button
                className="delete-btn"
                onClick={() => deleteCart(item.id)}
              >
                Delete
              </button>

            </div>

          ))}

          <div className="cart-total">
            <h2>Total: ₹{total}</h2>
          </div>

          <Link to="/checkout">
            <button className="checkout-btn">
                Proceed to Checkout →
            </button>
          </Link>
        </>

      )}

    </div>
  );
}

export default Cart;
