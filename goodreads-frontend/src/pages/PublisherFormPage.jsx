import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getPublisherById, addPublisher, updatePublisher } from "../api";

// Used for BOTH adding (/publishers/new) and editing (/publishers/5/edit)
function PublisherFormPage() {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();

  const [publisherName, setPublisherName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      loadPublisher();
    }
  }, [id]);

  async function loadPublisher() {
    try {
      const publisher = await getPublisherById(id); // GET /publishers/{id}
      setPublisherName(publisher.publisherName);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    // The Publisher entity expects: { publisherName }
    const publisher = { publisherName: publisherName };

    try {
      if (isEdit) {
        await updatePublisher(id, publisher);                    // PUT /publishers/{id}
        navigate("/publishers/" + id);
      } else {
        const savedPublisher = await addPublisher(publisher);    // POST /publishers
        navigate("/publishers/" + savedPublisher.publisherId);   // open the new publisher
      }
    } catch (err) {
      setError(err.message);
    }

    setSaving(false);
  }

  return (
    <div className="form-card">
      <Link to="/publishers" className="back-link">← Back to publishers</Link>
      <h1>{isEdit ? "Edit Publisher" : "Add New Publisher"}</h1>

      {error && <p className="alert alert-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Publisher name
          <input
            type="text"
            value={publisherName}
            onChange={(e) => setPublisherName(e.target.value)}
            placeholder="e.g. Bluebird Books"
            required
          />
        </label>

        <div className="form-actions">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Publisher"}
          </button>
          <Link to="/publishers" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

export default PublisherFormPage;
