import { Link } from "react-router-dom";
const PermissionDenied = () => {
  window.history.pushState({}, "", "/permission-denied");
  return (
    <div>
      <h2>Permission Denied</h2>
      <p>You don't have permission to access this resource.</p>
      <Link to="/">Go back to Home</Link>
    </div>
  );
};

export default PermissionDenied;