
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3502/products";

const categories = [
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

function ProductManagement() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Fruits");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Products load ஆகவில்லை. JSON Server check பண்ணு.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // CLEAR FORM
  const clearForm = () => {
    setName("");
    setPrice("");
    setCategory("Fruits");
    setImage("");
    setDescription("");
    setEditId(null);
  };

  // ADD / UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !image.trim() || !description.trim()) {
      setError("All fields fill பண்ணு.");
      return;
    }

    if (Number(price) <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    const productData = {
      name: name.trim(),
      price: Number(price),
      category,
      image: image.trim(),
      description: description.trim()
    };

    try {
      setLoading(true);
      setError("");

      let response;

      if (editId) {
        response = await fetch(`${API_URL}/${editId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(productData)
        });
      } else {
        response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(productData)
        });
      }

      if (!response.ok) {
        throw new Error("Save failed");
      }

      await fetchProducts();
      clearForm();

    } catch (err) {
      setError("Product save செய்ய முடியவில்லை.");
    } finally {
      setLoading(false);
    }
  };

  // EDIT PRODUCT
  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setImage(product.image);
    setDescription(product.description);
    setEditId(product.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "இந்த product-ஐ delete செய்யலாமா?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      await fetchProducts();

      if (String(editId) === String(id)) {
        clearForm();
      }

    } catch (err) {
      setError("Product delete செய்ய முடியவில்லை.");
    }
  };

  return (
    <div className="management-container">

      <div className="management-heading">
        <span>ADMIN PANEL</span>
        <h1>Product Management 🛒</h1>
        <p>Add, Edit and Delete your grocery products.</p>
      </div>

      {error && (
        <p className="management-error">{error}</p>
      )}

      {/* PRODUCT FORM */}

      <div className="management-form-card">

        <h2>
          {editId ? "✏️ Update Product" : "➕ Add New Product"}
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Product Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Price</label>
          <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Image URL</label>
          <input
            type="text"
            placeholder="Paste image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <label>Description</label>
          <textarea
            placeholder="Enter product description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="management-form-buttons">

            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : editId
                ? "Update Product"
                : "Add Product"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-edit-btn"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>

      {/* PRODUCT LIST */}

      <div className="management-list">

        <div className="management-list-heading">
          <h2>All Products</h2>
          <span>{products.length} Products</span>
        </div>

        <div className="management-grid">

          {products.length > 0 ? (
            products.map((product) => (
              <div className="management-card" key={product.id}>

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="management-card-content">

                  <span className="management-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <h4>₹{product.price}</h4>

                  <p>{product.description}</p>

                  <div className="management-actions">

                    <button
                      className="edit-product-btn"
                      onClick={() => editProduct(product)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-product-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              </div>
            ))
          ) : (
            <p>No Products Available</p>
          )}

        </div>

      </div>

    </div>
  );
}

export default ProductManagement;
