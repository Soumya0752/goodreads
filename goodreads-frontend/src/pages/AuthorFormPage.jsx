import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getBooks, getAuthorById, addAuthor, updateAuthor } from "../api";

// Used for BOTH adding (/authors/new) and editing (/authors/5/edit)
function AuthorFormPage() {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();

  const [authorName, setAuthorName] = useState("");
  const [selectedBookIds, setSelectedBookIds] = useState([]);

  const [books, setBooks] = useState([]); // all books, for the checkboxes

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadFormData();
  }, [id]);

  async function loadFormData() {
    try {
      // /books is paginated, so we ask for a big page to get all of them
      const data = await getBooks("", 0, 200);
      setBooks(data.content);

      // In edit mode, fill the form with the existing author
      if (isEdit) {
        const author = await getAuthorById(id);
        setAuthorName(author.authorName);
        setSelectedBookIds(author.books.map((b) => b.id));
      }
    } catch (err) {
      setError(err.message);
    }
  }

  function toggleBook(bookId) {
    if (selectedBookIds.includes(bookId)) {
      setSelectedBookIds(selectedBookIds.filter((x) => x !== bookId));
    } else {
      setSelectedBookIds([...selectedBookIds, bookId]);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    // The Author entity expects: { authorName, books: [{ id }] }
    const author = {
      authorName: authorName,
      books: selectedBookIds.map((bookId) => ({ id: bookId })),
    };

    try {
      if (isEdit) {
        await updateAuthor(id, author);                  // PUT /authors/{id}
        navigate("/authors/" + id);
      } else {
        const savedAuthor = await addAuthor(author);     // POST /authors
        navigate("/authors/" + savedAuthor.authorId);    // open the new author
      }
    } catch (err) {
      setError(err.message);
    }

    setSaving(false);
  }

  return (
    <div className="form-card">
      <Link to="/authors" className="back-link">← Back to authors</Link>
      <h1>{isEdit ? "Edit Author" : "Add New Author"}</h1>

      {error && <p className="alert alert-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Author name
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="e.g. Paulo Coelho"
            required
          />
        </label>

        <p className="field-label">Books written by this author</p>
        <div className="checkbox-grid">
          {books.map((book) => (
            <label key={book.id} className="checkbox-chip">
              <input
                type="checkbox"
                checked={selectedBookIds.includes(book.id)}
                onChange={() => toggleBook(book.id)}
              />
              {book.name}
            </label>
          ))}
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Author"}
          </button>
          <Link to="/authors" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

export default AuthorFormPage;
