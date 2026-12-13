import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch(() => setError("Unable to load this product."));
  }, [id]);

  if (error) return <p className="message">{error}</p>;
  if (!product) return <p className="message">Loading product...</p>;

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">? Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="rating">? {product.rating} / 5</div>
          <h2>${product.price}</h2>
          <p>{product.description}</p>
          <p className="stock">Available stock: {product.stock}</p>
          <button className="primary-button" onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}>
            Add to bag +
          </button>
        </div>
      </div>
    </main>
  );
}
