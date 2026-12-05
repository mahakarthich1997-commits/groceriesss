import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("freshmartUser") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("freshmartUser");
    alert("Logged out successfully!");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Please Login First</h2>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">👤</div>

        <h1>My Profile</h1>
        <p>Welcome to FreshMart!</p>

        <div className="profile-info">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;