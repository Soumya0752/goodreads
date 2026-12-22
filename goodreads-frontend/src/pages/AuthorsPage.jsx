import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAuthors, deleteAuthor } from "../api";
import { isAdmin } from "../auth";

function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadAuthors();
  }, []);

  async function loadAuthors() {
    setLoading(true);
    setError("");

    try {
      const data = await getAuthors(); // GET /authors: a plain list, so data
      setAuthors(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  async function handleDelete(author) {
    const ok = window.confirm('Delete author "' + author.authorName + '"?');
    if (!ok) return;

    try {
      await deleteAuthor(author.authorId);
      setMessage('"' + author.authorName + '" was deleted.');
      loadAuthors(); // load the list again, so the card disappears
    } catch (err) {
      setError(err.message);
    }
  }


  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Authors</h1>
          <p className="muted">{authors.length} authors</p>
        </div>
        {isAdmin() && (
          <Link to="/authors/new" className="btn btn-primary">+ Add Author</Link>
        )}
      </div>

      {message && <p className="alert alert-success">{message}</p>}
      {error && <p className="alert alert-error">{error}</p>}

      {loading ? (
        <p className="loading">Loading authors...</p>
      ) : (
        <div className="person-grid">
          {authors.map((author) => (
            <div className="person-card" key={author.authorId}>
              {/* First letter of the name, used as a simple avatar */}
              <div className={"avatar avatar-color-" + (author.authorId % 6)}>
                {author.authorName.charAt(0)}
              </div>

              <h3>
                <Link to={"/authors/" + author.authorId}>{author.authorName}</Link>
              </h3>
              <p className="muted">
                {author.books.length} {author.books.length === 1 ? "book" : "books"}
              </p>

              <div className="card-actions">
                <Link to={"/authors/" + author.authorId} className="btn btn-outline btn-sm">
                  View
                </Link>
                {isAdmin() && (
                  <>
                    <Link to={"/authors/" + author.authorId + "/edit"} className="btn btn-outline btn-sm">
                      Edit
                    </Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(author)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AuthorsPage;
