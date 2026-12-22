import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookById } from "../api";

// A clean "reading" page that shows the full text of one book.
// Any logged-in user can read every book: this is a free resource.
function ReadBookPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBook();
  }, [id]);

  async function loadBook() {
    try {
      const data = await getBookById(id); // GET /books/{id} includes bookContent
      setBook(data);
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
    return <p className="loading">Opening book...</p>;
  }

  return (
    <div className="reader">
      <Link to={"/books/" + book.id} className="back-link">← Back to book details</Link>

      <div className="reader-paper">
        <p className="reader-authors">
          {book.authors.length > 0
            ? book.authors.map((a) => a.authorName).join(", ")
            : "Unknown author"}
        </p>
        <h1 className="reader-title">{book.name}</h1>
        <p className="reader-publisher">{book.publisher.publisherName}</p>

        <hr className="reader-line" />

        {/* white-space: pre-wrap (in CSS) keeps the line breaks from the text */}
        <div className="reader-content">
          {book.bookContent || "This book has no content yet."}
        </div>
      </div>
    </div>
  );
}

export default ReadBookPage;
