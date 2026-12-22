import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPublishers, deletePublisher } from "../api";
import { isAdmin } from "../auth";

function PublishersPage() {
  const [publishers, setPublishers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPublishers();
  }, []);

  async function loadPublishers() {
    setLoading(true);
    setError("");

    try {
      const data = await getPublishers(); // GET /publishers: a plain list, so data
      setPublishers(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  async function handleDelete(publisher) {
    const ok = window.confirm('Delete publisher "' + publisher.publisherName + '"?');
    if (!ok) return;

    try {
      await deletePublisher(publisher.publisherId);
      setMessage('"' + publisher.publisherName + '" was deleted.');
      loadPublishers(); // load the list again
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


  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Publishers</h1>
          <p className="muted">{publishers.length} publishers</p>
        </div>
        {isAdmin() && (
          <Link to="/publishers/new" className="btn btn-primary">+ Add Publisher</Link>
        )}
      </div>

      {message && <p className="alert alert-success">{message}</p>}
      {error && <p className="alert alert-error">{error}</p>}

      {loading ? (
        <p className="loading">Loading publishers...</p>
      ) : (
        <div className="person-grid">
          {publishers.map((publisher) => (
            <div className="person-card" key={publisher.publisherId}>
              <div className={"avatar avatar-square avatar-color-" + (publisher.publisherId % 6)}>
                🏢
              </div>

              <h3>
                <Link to={"/publishers/" + publisher.publisherId}>{publisher.publisherName}</Link>
              </h3>
              <p className="muted">Publisher ID: {publisher.publisherId}</p>

              <div className="card-actions">
                <Link to={"/publishers/" + publisher.publisherId} className="btn btn-outline btn-sm">
                  View
                </Link>
                {isAdmin() && (
                  <>
                    <Link to={"/publishers/" + publisher.publisherId + "/edit"} className="btn btn-outline btn-sm">
                      Edit
                    </Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(publisher)}>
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

export default PublishersPage;
