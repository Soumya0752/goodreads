import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getBooks, deleteBook } from "../api";
import BookCover from "../components/BookCover";
import { isAdmin } from "../auth";

const PAGE_SIZE = 8; // how many books we show on one page

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(0);           // current page number (starts at 0)
  const [totalPages, setTotalPages] = useState(0);
  const [totalBooks, setTotalBooks] = useState(0);

  const [searchInput, setSearchInput] = useState(""); // what the user is typing
  const [searchText, setSearchText] = useState("");   // what we actually search for

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Runs when the page opens, and again whenever page or searchText changes
  useEffect(() => {
    loadBooks();
  }, [page, searchText]);

  async function loadBooks() {
    setLoading(true);
    setError("");

    try {
      // Ask the backend for one page of books
      const data = await getBooks(searchText, page, PAGE_SIZE);
      setBooks(data.content);               // the books on this page
      setTotalPages(data.totalPages);       // for "Page 1 of 4"
      setTotalBooks(data.totalElements);    // for "25 books in the library"
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  function handleSearch(event) {
    event.preventDefault();
    setPage(0);                  // go back to the first page
    setSearchText(searchInput);  // this triggers useEffect -> loadBooks()
  }

  function clearSearch() {
    setSearchInput("");
    setSearchText("");
    setPage(0);
  }

  async function handleDelete(book) {
    const ok = window.confirm('Delete "' + book.name + '"?');
    if (!ok) return;

    try {
      await deleteBook(book.id);
      setMessage('"' + book.name + '" was deleted.');
      loadBooks(); // load the list again, so the card disappears
    } catch (err) {
      setError(err.message);
    }
  }


  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Books</h1>
          <p className="muted">{totalBooks} books in the library</p>
        </div>
        {isAdmin() && (
          <Link to="/books/new" className="btn btn-primary">+ Add Book</Link>
        )}
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search books by name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn btn-primary">Search</button>
        {searchText && (
          <button type="button" className="btn btn-outline" onClick={clearSearch}>
            Clear
          </button>
        )}
      </form>

      {message && <p className="alert alert-success">{message}</p>}
      {error && <p className="alert alert-error">{error}</p>}

      {loading ? (
        <p className="loading">Loading books...</p>
      ) : books.length === 0 ? (
        <div className="empty-state">
          <h2>No books found</h2>
          <p>Try a different search.</p>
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
                <p className="book-publisher">{book.publisher.publisherName}</p>
                <p className="book-snippet">{book.description}</p>

                <div className="card-actions">
                  <Link to={"/books/" + book.id + "/read"} className="btn btn-green btn-sm">
                    📖 Read
                  </Link>
                  {isAdmin() && (
                    <>
                      <Link to={"/books/" + book.id + "/edit"} className="btn btn-outline btn-sm">
                        Edit
                      </Link>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book)}>
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-outline"
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
          >
            ← Previous
          </button>
          <span className="page-info">
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="btn btn-outline"
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages - 1}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default BooksPage;
