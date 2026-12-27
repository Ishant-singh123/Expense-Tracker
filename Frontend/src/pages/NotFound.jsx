import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function NotFound() {
  return (
    <div className="page page-narrow">
      <Card>
        <EmptyState
          icon="alert"
          title="Page not found"
          message="The page you are looking for does not exist."
          action={
            <Link to="/" className="btn btn-primary">
              Back to dashboard
            </Link>
          }
        />
      </Card>
    </div>
  );
}
