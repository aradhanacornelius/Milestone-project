
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  // Fetch products and categories
  useEffect(() => {

    const fetchProducts = async () => {

      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] =
          await Promise.all([
            fetch("https://fakestoreapi.com/products"),
            fetch("https://fakestoreapi.com/products/categories")
          ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to fetch products.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  // Search and filter products
  let filteredProducts = products.filter((product) => {

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products by price
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="home-page">

      <section className="hero">
        <h1>Welcome to ShopEase</h1>

        <p>
          Discover amazing products at great prices.
          Shop your favourites today!
        </p>
      </section>

      <section className="products-section">

        <h2>Our Products</h2>

        <div className="filter-container">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>

            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}

          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {loading && (
          <h3 className="loading">
            Loading products...
          </h3>
        )}

        {error && (
          <div className="error">
            {error}
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="result-count">
              Showing {filteredProducts.length} products
            </p>

            <div className="product-grid">

              {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))

              ) : (
                <h3>No products found!</h3>
              )}

            </div>
          </>
        )}

      </section>

    </div>
  );
}

export default Home;
