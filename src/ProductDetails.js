
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "http://localhost:3502/products";
const REVIEW_API = "http://localhost:3502/reviews";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Review states
  const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Get product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/${id}`);

        if (response.status === 404) {
          setProduct(null);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();
        setProduct(data);

      } catch (err) {
        setError("Product load ஆகவில்லை.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Get reviews for this product
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(
          `${REVIEW_API}?productId=${encodeURIComponent(id)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }

        const data = await response.json();
        setReviews(data);

      } catch (err) {
        console.log("Review Error:", err);
      }
    };

    fetchReviews();
  }, [id]);

  // Submit review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");

    if (!reviewName.trim() || !comment.trim()) {
      setReviewError("Please fill all fields.");
      return;
    }

    const newReview = {
      productId: String(id),
      name: reviewName.trim(),
      rating: Number(rating),
      comment: comment.trim(),
      date: new Date().toLocaleDateString()
    };

    try {
      setSubmitting(true);

      const response = await fetch(REVIEW_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newReview)
      });

      if (!response.ok) {
        throw new Error("Review not saved");
      }

      const savedReview = await response.json();

      setReviews((previousReviews) => [
        ...previousReviews,
        savedReview
      ]);

      setReviewName("");
      setRating(5);
      setComment("");

    } catch (err) {
      setReviewError("Review save ஆகவில்லை. JSON Server check பண்ணு.");
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate average rating
  const averageRating = reviews.length
    ? (
        reviews.reduce(
          (total, review) => total + Number(review.rating),
          0
        ) / reviews.length
      ).toFixed(1)
    : "0.0";

  if (loading) {
    return <div className="details-not-found">Loading...</div>;
  }

  if (error) {
    return <div className="details-not-found">{error}</div>;
  }

  if (!product) {
    return (
      <div className="details-not-found">
        <h2>😔 Product Not Found!</h2>
        <Link to="/products" className="back-btn">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <div className="details-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to="/products">Products</Link> /{" "}
        <strong>{product.name}</strong>
      </div>

      <div className="details-container">

        <div className="details-image-box">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">

          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="details-rating">
            ⭐⭐⭐⭐⭐
            <span>Fresh Quality Product</span>
          </div>

          <h2 className="details-price">
            ₹{product.price}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-info">
            <p>✅ Fresh Quality</p>
            <p>🚚 Fast Delivery</p>
            <p>💚 Best Price</p>
          </div>

          <button
            className="details-add-btn"
            onClick={() => addToCart(product)}
          >
            🛒 Add to Cart
          </button>

          <Link to="/products" className="back-btn">
            ← Back to Products
          </Link>

        </div>
      </div>

      {/* PRODUCT REVIEWS */}
      <section className="product-reviews">

        <h2>⭐ Customer Reviews</h2>

        <div className="review-summary">
          <h3>{averageRating} / 5 ⭐</h3>
          <p>{reviews.length} Customer Reviews</p>
        </div>

        {/* Review Form */}
        <div className="review-form-box">
          <h3>Write Your Review</h3>

          <form onSubmit={handleReviewSubmit}>

            <input
              type="text"
              placeholder="Enter your name"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
            />

            <label>Choose Rating</label>

            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
              <option value="4">⭐⭐⭐⭐ - Very Good</option>
              <option value="3">⭐⭐⭐ - Good</option>
              <option value="2">⭐⭐ - Average</option>
              <option value="1">⭐ - Poor</option>
            </select>

            <textarea
              placeholder="Write your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            {reviewError && (
              <p className="review-error">{reviewError}</p>
            )}

            <button
              type="submit"
              className="review-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>

          </form>
        </div>

        {/* Display Reviews */}
        <div className="review-list">
          <h3>Customer Feedback</h3>

          {reviews.length === 0 ? (
            <p className="no-reviews">
              No reviews yet. Be the first to review this product!
            </p>
          ) : (
            reviews.map((review) => (
              <div className="review-card" key={review.id}>
                <h4>👤 {review.name}</h4>

                <p className="review-stars">
                  {"⭐".repeat(Number(review.rating))}
                </p>

                <p>{review.comment}</p>

                <small>{review.date}</small>
              </div>
            ))
          )}
        </div>

      </section>

    </div>
  );
}

export default ProductDetails;
