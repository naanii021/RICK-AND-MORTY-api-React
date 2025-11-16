import { useState } from "react";
import { Link } from "react-router-dom";
import "../index.css"; // o crea un navbar.css si prefieres separarlo

function Navbar() {
  // Estado para mostrar u ocultar el menú
  const [menuOpen, setMenuOpen] = useState(false);

  // Función que alterna el menú
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      {/* LOGO O TÍTULO */}
      <div className="navbar-logo">
        <Link to="/">Rick & Morty👽</Link>
      </div>

      {/* BOTÓN DEL MENÚ (solo visible en móvil) */}
      <button className="menu-toggle" onClick={toggleMenu}>
        {menuOpen ? "✖" : "☰"}
      </button>

      {/* ENLACES DEL MENÚ */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/Personajes">Personajes</Link></li>
        <li><Link to="/PersonajesAuto">Auto Personajes</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
