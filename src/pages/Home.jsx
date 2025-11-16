import React from "react";
import { Link } from "react-router-dom"; // ✅ Esta línea faltaba
import "../index.css"; // enlazamos el css 
import fondo from "../assets/fondo2.jpg"; // importamos la imagen de fondo
import Navbar from "./navbar";
import Pointer from "./pointer"; // importamos el cursor personalizado

function Home() {
    return (
        <>
        <Pointer />

        <div className="navbar">
            <Navbar />
        </div>

        <div className="central">
                <h1>Bienvenido a la Página Principal</h1>
                <p>Esta es la página de inicio de nuestra aplicación React.</p>
                <div className="botones">
                    <button className="enlace"><Link to="/Personajes">Ir a Personajes</Link></button>
                    <button className="enlace"><Link to="/PersonajesAuto">Ir a Personajes Auto</Link></button>
                </div>
            </div>
            </>
    );
};

export default Home;
