import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getBookById, addBook, updateBook, getPublishers, getAuthors } from "../api";

// This one page is used for BOTH adding and editing a book.
// - /books/new       -> id is undefined  -> add mode
// - /books/5/edit    -> id is "5"        -> edit mode
function BookFormPage() {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();

  // form fields
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [bookContent, setBookContent] = useState("");
  const [publisherId, setPublisherId] = useState("");
  const [selectedAuthorIds, setSelectedAuthorIds] = useState([]);

  // lists for the dropdown and checkboxes
  const [publishers, setPublishers] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadFormData();
  }, [id]);

  async function loadFormData() {
    try {
      setPublishers(await getPublishers());
      setAuthors(await getAuthors());

      // In edit mode, fill the form with the existing book
      if (isEdit) {
        const book = await getBookById(id);
        setName(book.name);
        setImageUrl(book.imageUrl || "");
        setDescription(book.description || "");
        setBookContent(book.bookContent || "");
        setPublisherId(book.publisher.publisherId);
        setSelectedAuthorIds(book.authors.map((a) => a.authorId));
      }
    } catch (err) {
      setError(err.message);
    }
  }

  // Add the author id if it is not selected, remove it if it is
  function toggleAuthor(authorId) {
    if (selectedAuthorIds.includes(authorId)) {
      setSelectedAuthorIds(selectedAuthorIds.filter((x) => x !== authorId));
    } else {
      setSelectedAuthorIds([...selectedAuthorIds, authorId]);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    // This is exactly the JSON shape the Book entity expects
    const book = {
      name: name,
      imageUrl: imageUrl,
      description: description,
      bookContent: bookContent,
      publisher: { publisherId: Number(publisherId) },
      authors: selectedAuthorIds.map((authorId) => ({ authorId: authorId })),
    };

    try {
      if (isEdit) {
        await updateBook(id, book);              // PUT /books/{id}
        navigate("/books/" + id);
      } else {
        const savedBook = await addBook(book);   // POST /books
        navigate("/books/" + savedBook.id);      // open the new book
      }
    } catch (err) {
      setError(err.message);
    }

    setSaving(false);
  }

  return (
    <div className="form-card">
      <Link to="/books" className="back-link">← Back to books</Link>
      <h1>{isEdit ? "Edit Book" : "Add New Book"}</h1>

      {error && <p className="alert alert-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Book name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. The Alchemist"
            required
          />
        </label>

        <label>
          Image URL <span className="muted">(optional)</span>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/cover.jpg"
          />
        </label>

        <label>
          Description <span className="muted">(short summary)</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this book about?"
            rows="3"
          />
        </label>

        <label>
          Book content <span className="muted">(the full text readers will see)</span>
          <textarea
            value={bookContent}
            onChange={(e) => setBookContent(e.target.value)}
            placeholder="Paste the book text here..."
            rows="10"
          />
        </label>

        <label>
          Publisher
          <select
            value={publisherId}
            onChange={(e) => setPublisherId(e.target.value)}
            required
          >
            <option value="">-- choose a publisher --</option>
            {publishers.map((p) => (
              <option key={p.publisherId} value={p.publisherId}>
                {p.publisherName}
              </option>
            ))}
          </select>
        </label>

        <p className="field-label">Authors</p>
        <div className="checkbox-grid">
          {authors.map((author) => (
            <label key={author.authorId} className="checkbox-chip">
              <input
                type="checkbox"
                checked={selectedAuthorIds.includes(author.authorId)}
                onChange={() => toggleAuthor(author.authorId)}
              />
              {author.authorName}
            </label>
          ))}
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Book"}
          </button>
          <Link to="/books" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

export default BookFormPage;
