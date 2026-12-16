import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";
import StatusMessage from "../components/StatusMessage.jsx";

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <StatusMessage type="error">No movie has that id.</StatusMessage>
        <button className="btn" onClick={() => navigate("/items")}>
          Back to the list
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <div className="card">
        <p><b>Id:</b> {item.id}</p>
        <p><b>Category:</b> {item.category}</p>
        <p><b>Year:</b> {item.year}</p>
        <p><b>Director:</b> {item.director}</p>
        <p><b>Rating:</b> {item.rating}</p>
      </div>
      <button className="btn" onClick={() => navigate("/items")}>
        Back to the list
      </button>
    </div>
  );
}
