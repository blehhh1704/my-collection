import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Movie Collection</h1>
      <p>Classics and brand new releases that I love.</p>
      <p className="big">I have {items.length} movies in my collection.</p>
      <Link className="btn" to="/items">See all movies</Link>
    </div>
  );
}
