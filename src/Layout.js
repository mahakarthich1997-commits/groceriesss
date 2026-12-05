import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav className="navbar">
        <h2>My Website</h2>

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/newpost">New Post</Link>
        <Link to="/post">Post Page</Link>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;