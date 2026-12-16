import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.jsx";

export default function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <StatusMessage type="error">This page does not exist.</StatusMessage>
      <Link className="btn" to="/">Go back home</Link>
    </div>
  );
}
