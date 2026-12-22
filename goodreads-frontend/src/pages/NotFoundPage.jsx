import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="empty-state">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link to="/books" className="btn btn-primary">Go to Books</Link>
    </div>
  );
}

export default NotFoundPage;
