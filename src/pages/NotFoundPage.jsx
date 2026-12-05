// Fallback 404 page for unrecognized routes
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="card not-found-card">
      <h1 className="page-title">404 — Page Not Found</h1>
      <p className="body-text">
        The page you requested does not exist or may have been moved.
      </p>
      <Link to="/" className="btn">
        Return Home
      </Link>
    </section>
  );
}

export default NotFoundPage;