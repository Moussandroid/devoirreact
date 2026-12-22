export default function FilmCard({ film, estFavori, changerFavori, supprimerFilme }) {
  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="card-text mb-0">Réalisateur : {film.realisateur}</p>
        <p className="card-text mb-0">Année : {film.annee}</p>
        <p className="card-text mb-0">Genre : {film.genre}</p>
        <p className="card-text">Note : {film.note}/10</p>
      </div>
      <div className="card-footer d-flex flex-wrap gap-2">
        <button
          className={estFavori ? "btn btn-warning" : "btn btn-outline-warning"}
          onClick={() => changerFavori(film.id)}
        >
          {estFavori ? "Retirer" : "Favori"}
        </button>
        <button className="btn btn-outline-danger" onClick={() => supprimerFilme(film.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}
