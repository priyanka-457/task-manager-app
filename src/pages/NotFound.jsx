import { Link } from "react-router-dom";
import { getToken } from "../utils/storage";

function NotFound() {
  const token = getToken();

  return (
    <main className="not-found">
      <div className="not-found-card">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are trying to open does not exist.</p>

        <Link to={token ? "/dashboard" : "/login"} className="back-link">
          Go Back
        </Link>
      </div>
    </main>
  );
}

export default NotFound;