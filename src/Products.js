
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:3502/products";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Fruits",
    "Vegetables",
    "Dairy",
    "Bakery",
    "Meat & Seafood",
    "Rice & Grains",
    "Oil & Masala",
    "Snacks",
    "Beverages",
    "Dry Fruits",
    "Household"
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError("Products load ஆகவில்லை. JSON Server check பண்ணு.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || product.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="products-container">

      <div className="products-heading">
        <span>OUR COLLECTION</span>
        <h1>Fresh Grocery Products 🛒</h1>
        <p>Choose your favourite fresh products.</p>
      </div>

      <div className="shop-layout">

        <aside className="category-sidebar">
          <h2>Categories</h2>

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "category-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item === "All" && "🛍️"}
              {item === "Fruits" && "🍎"}
              {item === "Vegetables" && "🥦"}
              {item === "Dairy" && "🥛"}
              {item === "Bakery" && "🍞"}
              {item === "Meat & Seafood" && "🍗"}
              {item === "Rice & Grains" && "🌾"}
              {item === "Oil & Masala" && "🌶️"}
              {item === "Snacks" && "🍿"}
              {item === "Beverages" && "🥤"}
              {item === "Dry Fruits" && "🥜"}
              {item === "Household" && "🧹"}
              {" "}{item}
            </button>
          ))}

          <div className="sidebar-offer">
            <h3>Fresh Deals!</h3>
            <p>Shop fresh and save more.</p>
            <span>💚</span>
          </div>
        </aside>

        <main className="shop-products">

          <div className="product-topbar">
            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span>{filteredProducts.length} Products</span>
          </div>

          {loading && <p>Loading products...</p>}

          {error && <p className="management-error">{error}</p>}

          {!loading && !error && (
            <div className="products-grid">

              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="product-card" key={product.id}>

                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="price">₹{product.price}</p>

                    <div className="product-buttons">

                      <Link
                        to={`/products/${product.id}`}
                        className="view-details-btn"
                      >
                        View Details
                      </Link>

                      <button
                        className="add-btn"
                        onClick={() => addToCart(product)}
                      >
                        + Add to Cart
                      </button>

                    </div>

                  </div>
                ))
              ) : (
                <div className="no-products">
                  <h2>😔 No Products Found</h2>
                  <p>Try another search or category.</p>
                </div>
              )}

            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default Products;
