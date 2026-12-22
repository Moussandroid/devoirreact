import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Accueil from "./pages/Accueil";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";
import Films from "./pages/Films";
import { useState } from "react";
import donnees from "./data/films";
import FilmCard from "./components/FilmCard";
import FilmList from "./components/FilmList";
import Navbar from "./components/Navbar";

 

export default function App() {
  const [film,setFilm] = useState(donnees)

  const ajoutfilm = (onAjouter) =>
    setFilm((film) => [...film, { ...onAjouter, id: Date.now() }]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-emerald-500">CINE +</Link>
            <div className="flex gap-6">
              <Link to="/" className="hover:text-emerald-400">Accueil</Link>
              <Link to="/films" className="hover:text-emerald-400">Film</Link>
              <Link to="/ajouterfilm" className="hover:text-emerald-400">Ajouter</Link>
              <Link to="/favoris" className="hover:text-emerald-400">Favoris</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Accueil/>} />
            <Route path="/ajouterfilm" element={<AjouterFilm onAjouter={ajoutfilm}/>} />
            <Route path="/favoris" element={<Favoris/>} />
            <Route path="/films" element={<Films/>} />
            <Route path="/filmcard" element={<FilmCard/>} />
            <Route path="/filmlist" element={<FilmList/>} />
            <Route path="/navbar" element={<Navbar/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
