import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getPublisherById, getPublisherBooks, deletePublisher } from "../api";
import BookCover from "../components/BookCover";
import { isAdmin } from "../auth";

function PublisherDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [publisher, setPublisher] = useState(null);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPublisher();
  }, [id]);

  async function loadPublisher() {
    try {
      const publisherData = await getPublisherById(id);   // GET /publishers/{id}
      const booksData = await getPublisherBooks(id);      // GET /publishers/{id}/books
      setPublisher(publisherData);
      setBooks(booksData);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const ok = window.confirm('Delete publisher "' + publisher.publisherName + '"?');
    if (!ok) return;

    try {
      await deletePublisher(publisher.publisherId);   // DELETE /publishers/{id}
      navigate("/publishers");                        // go back only after the delete worked
    } catch (err) {
      // The backend refuses a publisher that still has books (409 Conflict)
      if (err.message.includes("database rule")) {
        setError("Cannot delete this publisher because it still has books. " +
          "Delete or move its books first.");
      } else {
        setError(err.message);
      }
    }
  }


  if (error) {
    return (
      <div>
        <p className="alert alert-error">{error}</p>
        <Link to="/publishers" className="btn btn-outline">← Back to publishers</Link>
      </div>
    );
  }

  if (!publisher) {
    return <p className="loading">Loading publisher...</p>;
  }

  return (
    <div>
      <Link to="/publishers" className="back-link">← Back to publishers</Link>

      <div className="profile-header">
        <div className={"avatar avatar-large avatar-square avatar-color-" + (publisher.publisherId % 6)}>
          🏢
        </div>
        <div>
          <h1>{publisher.publisherName}</h1>
          <p className="muted">Publisher ID: {publisher.publisherId} · {books.length} books</p>
        </div>

        {isAdmin() && (
          <div className="card-actions profile-actions">
            <Link to={"/publishers/" + publisher.publisherId + "/edit"} className="btn btn-primary">Edit</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>

      <h2 className="section-title">Books published by {publisher.publisherName}</h2>

      {books.length === 0 ? (
        <div className="empty-state">
          <p>This publisher has no books yet.</p>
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
                <p className="book-authors">
                  {book.authors.length > 0
                    ? book.authors.map((a) => a.authorName).join(", ")
                    : "Unknown author"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PublisherDetailsPage;
