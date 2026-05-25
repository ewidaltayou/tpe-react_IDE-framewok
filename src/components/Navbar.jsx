import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar-modern">

      <div className="container navbar-content">

        <Link to="/" className="logo">
          TaskFlow
        </Link>

        <nav className="nav-links">
          <Link to="/">Dashboard</Link>
        </nav>

      </div>

    </header>
  );
}

export default Navbar;