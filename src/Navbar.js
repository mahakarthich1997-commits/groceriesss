
import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Navbar({ cartCount }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">

        <button
          className="menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>

        {/* COLORFUL FRESHMART LOGO */}
        <Link to="/" className="logo">

          <svg
            className="logo-icon"
            viewBox="0 0 64 64"
            width="55"
            height="55"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="basketGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b99aff" />
                <stop offset="100%" stopColor="#7048e8" />
              </linearGradient>

              <linearGradient id="handleGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#16c784" />
                <stop offset="100%" stopColor="#07834e" />
              </linearGradient>
            </defs>

            {/* HANDLE */}
            <path
              d="M7 10 H14 L21 42 Q22 46 27 46 H49"
              fill="none"
              stroke="url(#handleGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* BASKET */}
            <path
              d="M19 19 H56 L50 39 H24 Z"
              fill="url(#basketGradient)"
              stroke="#5532c5"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* BASKET DETAILS */}
            <path
              d="M28 22 L31 36 M39 22 L39 36 M49 22 L46 36"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* WHEELS */}
            <circle cx="29" cy="53" r="5" fill="#16a36a" />
            <circle cx="48" cy="53" r="5" fill="#ff9b42" />
            <circle cx="29" cy="53" r="2" fill="#ffffff" />
            <circle cx="48" cy="53" r="2" fill="#ffffff" />

            {/* SHINE */}
            <path
              d="M25 23 L32 23"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>

          <span className="logo-text">FreshMart</span>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/admin/products">Manage Products</Link>
        

          <Link to="/cart">
            Cart <span className="cart-badge">{cartCount}</span>
          </Link>
        </div>
      </nav>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-header">
          <h2>🛒 FreshMart</h2>

          <button onClick={closeSidebar}>
            ✕
          </button>
        </div>

        {/* PROFILE */}
        <div className="profile-box">
          <div className="profile-icon">👤</div>

          <div>
            <h3>User Profile</h3>
            <p>Welcome to FreshMart</p>
          </div>
        </div>

        {/* SIDEBAR LINKS */}
        <div className="sidebar-links">

          <Link to="/profile" onClick={closeSidebar}>
            👤 Profile
          </Link>

          <Link to="/users" onClick={closeSidebar}>
            👥 Users
          </Link>

          <Link to="/settings" onClick={closeSidebar}>
            ⚙️ Settings
          </Link>

          <Link to="/more" onClick={closeSidebar}>
            ⋯ More
          </Link>
          <Link to="/login">Login</Link>
<Link to="/signup">Signup</Link>
<Link to="/profile">Profile</Link>

        </div>
      </div>
    </>
  );
}

export default Navbar;
