import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, dispatch } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="cart-page">
      <span className="eyebrow">YOUR SELECTION</span>
      <h1>Shopping bag</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">??</div>
          <h2>Your bag is waiting</h2>
          <p>Discover something lovely and add it here.</p>
          <Link to="/" className="primary-button">Explore products</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <strong>${item.price}</strong>
                  <div className="quantity">
                    <button onClick={() => dispatch({ type: "DECREASE", payload: item.id })}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch({ type: "INCREASE", payload: item.id })}>+</button>
                  </div>
                </div>
                <button className="remove-button" onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}>Remove</button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <Link to="/" className="continue-link">? Continue shopping</Link>
        </>
      )}
    </main>
  );
}
