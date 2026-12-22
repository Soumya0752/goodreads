import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getBookById, getBookPublisher, getBookAuthors, deleteBook } from "../api";
import BookCover from "../components/BookCover";
import { isAdmin } from "../auth";

function BookDetailsPage() {
  const { id } = useParams(); // the book id from the URL  /books/:id
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [publisher, setPublisher] = useState(null);
  const [authors, setAuthors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBook();
  }, [id]);

  async function loadBook() {
    try {
      // Three separate endpoints from BookController
      const bookData = await getBookById(id);
      const publisherData = await getBookPublisher(id);
      const authorsData = await getBookAuthors(id);

      setBook(bookData);
      setPublisher(publisherData);
      setAuthors(authorsData);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const ok = window.confirm('Delete "' + book.name + '"?');
    if (!ok) return;

    try {
      await deleteBook(book.id);   // DELETE /books/{id}
      navigate("/books");          // go back only after the delete worked
    } catch (err) {
      setError(err.message);
    }
  }


  if (error) {
    return (
      <div>
        <p className="alert alert-error">{error}</p>
        <Link to="/books" className="btn btn-outline">← Back to books</Link>
      </div>
    );
  }

  if (!book) {
    return <p className="loading">Loading book...</p>;
  }

  return (
    <div>
      <Link to="/books" className="back-link">← Back to books</Link>

      <div className="details-card">
        <div className="details-cover">
          <BookCover book={book} />
        </div>

        <div className="details-body">
          <h1>{book.name}</h1>

          <p className="book-description">
            {book.description || "No description yet."}
          </p>

          <Link to={"/books/" + book.id + "/read"} className="btn btn-green">
            📖 Read this book
          </Link>

          <div className="details-row">
            <span className="details-label">Book ID</span>
            <span>{book.id}</span>
          </div>

          <div className="details-row">
            <span className="details-label">Publisher</span>
            <span>
              {publisher ? (
                <Link to={"/publishers/" + publisher.publisherId} className="tag tag-green">
                  {publisher.publisherName}
                </Link>
              ) : (
                "Unknown"
              )}
            </span>
          </div>

          <div className="details-row">
            <span className="details-label">Authors</span>
            <span className="tag-list">
              {authors.length === 0 && "No authors yet"}
              {authors.map((author) => (
                <Link key={author.authorId} to={"/authors/" + author.authorId} className="tag">
                  {author.authorName}
                </Link>
              ))}
            </span>
          </div>

          <div className="details-row">
            <span className="details-label">Image URL</span>
            <span className="muted small">{book.imageUrl || "none"}</span>
          </div>

          {isAdmin() && (
            <div className="card-actions">
              <Link to={"/books/" + book.id + "/edit"} className="btn btn-primary">Edit</Link>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;
