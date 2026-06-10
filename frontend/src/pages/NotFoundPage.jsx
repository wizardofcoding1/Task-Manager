import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="notfound-shell">
      <p className="eyebrow">404</p>
      <h1>That page drifted out of scope.</h1>
      <p>The route you requested does not exist in this frontend.</p>
      <Link className="button button-primary" to="/dashboard">
        Back to dashboard
      </Link>
    </main>
  );
}

export default NotFoundPage;
