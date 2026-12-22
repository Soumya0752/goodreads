import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getAuthorById, getAuthorBooks, deleteAuthor } from "../api";
import BookCover from "../components/BookCover";
import { isAdmin } from "../auth";

function AuthorDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [author, setAuthor] = useState(null);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadAuthor();
  }, [id]);

  async function loadAuthor() {
    try {
      const authorData = await getAuthorById(id);   // GET /authors/{id}
      const booksData = await getAuthorBooks(id);   // GET /authors/{id}/books
      setAuthor(authorData);
      setBooks(booksData);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const ok = window.confirm('Delete author "' + author.authorName + '"?');
    if (!ok) return;

    try {
      await deleteAuthor(author.authorId);   // DELETE /authors/{id}
      navigate("/authors");                  // go back only after the delete worked
    } catch (err) {
      setError(err.message);
    }
  }


  if (error) {
    return (
      <div>
        <p className="alert alert-error">{error}</p>
        <Link to="/authors" className="btn btn-outline">← Back to authors</Link>
      </div>
    );
  }

  if (!author) {
    return <p className="loading">Loading author...</p>;
  }

  return (
    <div>
      <Link to="/authors" className="back-link">← Back to authors</Link>

      <div className="profile-header">
        <div className={"avatar avatar-large avatar-color-" + (author.authorId % 6)}>
          {author.authorName.charAt(0)}
        </div>
        <div>
          <h1>{author.authorName}</h1>
          <p className="muted">Author ID: {author.authorId} · {books.length} books</p>
        </div>

        {isAdmin() && (
          <div className="card-actions profile-actions">
            <Link to={"/authors/" + author.authorId + "/edit"} className="btn btn-primary">Edit</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>

      <h2 className="section-title">Books by {author.authorName}</h2>

      {books.length === 0 ? (
        <div className="empty-state">
          <p>This author has no books yet.</p>
        </div>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div className="book-card" key={book.id}>
              <Link to={"/books/" + book.id}>
                <BookCover book={book} />
              </Link>
              <div className="book-card-body">
                <h3 className="book-title">
                  <Link to={"/books/" + book.id}>{book.name}</Link>
                </h3>
                <p className="book-publisher">{book.publisher.publisherName}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AuthorDetailsPage;
