import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import Inicio from "./Pages/Inicio.jsx";
import { Constumbres } from "./Pages/Constumbres.jsx";
import { Gastronomia } from "./Pages/Gastronomia.jsx";
import { Villancicos } from "./Pages/Villancicos.jsx";
import { Historia } from "./Pages/Historia.jsx";

function App() {
  return (
    <div className="padre">
      <div className="cabecera">
        <nav className="navbar navbar-expand-lg bg-light" style={{backgroundColor: "#1759c4ff;"}}>
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              MENÚ
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/">
                    Inicio
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/constumbres">
                    Constumbres
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/gastronomia">
                    Gastronomía
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/villancicos">
                    Villancicos
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/historia">
                    Historia
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
      <div className="contenido">

      </div>
      <div className="ads">
        <h3>Publicidad</h3>
      </div>
      <div className="pie">
        <h3>Derechos Reservados © 2024</h3>
      </div>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/constumbres" element={<Constumbres />} />
        <Route path="/gastronomia" element={<Gastronomia />} />
        <Route path="/villancicos" element={<Villancicos />} />
        <Route path="/historia" element={<Historia />} />
      </Routes>
    </div>
  );
}
export default App;
