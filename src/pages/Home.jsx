import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import useDebounce from "../hooks/useDebounce";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=0")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load products.");
        return response.json();
      })
      .then((data) => setProducts(data.products))
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map((item) => item.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">? THE NOVA COLLECTION</span>
          <h1>Find your next<br /><span>favorite thing.</span></h1>
          <p>Thoughtfully selected products for your everyday life.</p>
          <a href="#products" className="hero-button">Explore collection ?</a>
        </div>
        <div className="hero-art">?</div>
      </section>

      <section className="catalog" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>Explore products</h2>
          </div>
          <span className="result-count">{filteredProducts.length} items</span>
        </div>

        <SearchBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
        />

        {loading && <p className="message">Loading products...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && filteredProducts.length === 0 &&
          <p className="message">No products found. Try another search.</p>}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
