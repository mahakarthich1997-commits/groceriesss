import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3502/users";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}?email=${encodeURIComponent(email.trim().toLowerCase())}`
      );

      if (!response.ok) {
        throw new Error("Server error");
      }

      const users = await response.json();

      const user = users.find(
        (item) => item.password === password
      );

      if (!user) {
        setMessage("Invalid email or password");
        return;
      }

      const loggedUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      };

      localStorage.setItem(
        "freshmartUser",
        JSON.stringify(loggedUser)
      );

      alert("Login successful!");
      navigate("/profile");
    } catch (error) {
      setMessage("Server error. Check JSON Server.");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">Login to FreshMart</p>

        {message && <p className="auth-error">{message}</p>}

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="auth-button">
          Login
        </button>

        <p className="auth-footer">
          New to FreshMart? <Link to="/signup">Create Account</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;