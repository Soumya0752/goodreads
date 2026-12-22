import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api";


function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await register(username, password, role);
      setSuccess("Account created! You can login now.");
      setUsername("");
      setPassword("");
    } catch (err) {
      if (err.message.includes("database rule")) {
        setError("That username is already taken. Please choose another one.");
      } else {
        setError(err.message);
      }
    }

    setLoading(false);
  }

  return (
    <div className="auth-card">
      <h1 className="auth-title">Create account</h1>
      <p className="muted">Join Goodreads to explore books</p>

      {error && <p className="alert alert-error">{error}</p>}
      {success && (
        <p className="alert alert-success">
          {success} <Link to="/login">Go to login</Link>
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Choose a password"
            required
          />
        </label>

        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="USER">USER - can view books, authors and publishers</option>
            <option value="ADMIN">ADMIN - can also add, edit and delete</option>
          </select>
        </label>

        <button className="btn btn-primary btn-full" disabled={loading}>
          {loading ? "Creating..." : "Register"}
        </button>
      </form>

      <p className="muted auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
