import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>

      <button type="button" onClick={() => navigate("/dashboard")}>
        Return to Dashboard
      </button>
    </div>
  );
}

export default NotFound;