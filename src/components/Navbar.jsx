import { Link } from "react-router-dom";

export default function Navbar({ nbFavoris }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">CinéApp</Link>
        <div className="navbar-nav flex-row flex-wrap gap-3">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/films">Films</Link>
          <Link className="nav-link" to="/ajouter">Ajouter</Link>
          <Link className="nav-link" to="/favoris">
            Favoris <span className="badge bg-danger">{nbFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
