import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.thumbnail} alt={product.title} />
        <span className="category-tag">{product.category}</span>
      </Link>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>${product.price}</strong>
          <button onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}>
            + Add
          </button>
        </div>
        <Link className="details-link" to={`/product/${product.id}`}>View details ?</Link>
      </div>
    </article>
  );
}
