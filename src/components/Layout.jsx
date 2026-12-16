import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <span className="brand"> My Movies</span>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Movies</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>

      <main className="page">
        <Outlet />
      </main>

      <footer className="footer">CSE-2340 · My Movie Collection</footer>
    </div>
  );
}
