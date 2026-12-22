import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { isLoggedIn, getUsername, getRole, removeToken } from "../auth";
import { logout } from "../api";

function Navbar() {
  const navigate = useNavigate();

  // useLocation() makes the navbar re-render every time the page changes,
  // so it shows the right buttons right after login or logout.
  useLocation();

  const loggedIn = isLoggedIn();

  async function handleLogout() {
    try {
      await logout();      // 1. tell the backend: this token is finished
    } catch (err) {
      // even if the server cannot be reached, we still log out here
    }
    removeToken();         // 2. forget the token in the browser
    navigate("/login");    // 3. go to the login page
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">📚</span> Goodreads
      </Link>

      {loggedIn && (
        <div className="nav-links">
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/authors">Authors</NavLink>
          <NavLink to="/publishers">Publishers</NavLink>
        </div>
      )}

      <div className="nav-right">
        {loggedIn ? (
          <>
            <span className="user-chip">
              👤 {getUsername()}
              <span className={"role-badge " + (getRole() === "ADMIN" ? "role-admin" : "role-user")}>
                {getRole()}
              </span>
            </span>
            <button className="btn btn-light btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-plain-link">Login</Link>
            <Link to="/register" className="btn btn-light btn-sm">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
