import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">? NOVA<span>STORE</span></Link>
      <div className="nav-links">
        <Link to="/">Discover</Link>
        <Link to="/cart" className="cart-link">Bag ?? <b>{count}</b></Link>
      </div>
    </nav>
  );
}
