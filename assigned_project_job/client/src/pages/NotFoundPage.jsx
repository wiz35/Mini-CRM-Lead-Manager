import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="not-found">
    <h1>404</h1>
    <p>Page not found.</p>
    <Link className="btn btn-primary" to="/">Go to Dashboard</Link>
  </div>
);

export default NotFoundPage;
