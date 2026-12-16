import { Link } from "react-router-dom";
export default function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p className="tag">{item.category}</p>
      <p className="muted">{item.year} · {item.director}</p>
      <p>⭐ {item.rating}</p>
      <Link className="btn" to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}
