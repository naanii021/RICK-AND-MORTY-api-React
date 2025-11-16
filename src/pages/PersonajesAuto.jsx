import { useState, useEffect } from 'react';
import Navbar from './navbar';
import Fondo from "../assets/images.jpg"; // Fondo Rick & Morty
import Pointer from "./pointer"; // importamos el cursor personalizado

const styles = {
  body: {
    backgroundImage: `url(${Fondo})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    padding: "20px",
    overflowX: "hidden",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "16px",
    marginTop: "30px",
  },
  card: {
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    padding: "16px",
    textAlign: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: "white",
    boxShadow: "0 0 15px rgba(90, 255, 148, 0.3)",
    transition: "transform 0.2s ease, box-shadow 0.3s ease",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 0 25px rgba(90, 255, 148, 0.6)",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    border: "2px solid #5aff94",
    marginBottom: "10px",
  },
  name: {
    fontSize: "1.4em",
    margin: "8px 0",
    color: "#5aff94",
    textShadow: "2px 2px 0 #000",
  },
  button: {
    backgroundColor: "#5aff94",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    padding: "8px 12px",
    marginTop: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  details: {
    marginTop: "10px",
    textAlign: "left",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "8px",
    padding: "10px",
    lineHeight: "1.6",
  },
};


const PersonajesAuto = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null); // almacena el ID de la carta abierta
  const [hoveredCard, setHoveredCard] = useState(null);

  // Llamada a la API
  useEffect(() => {
    let cancelled = false;

    const fetchPage = async (p) => {
      setLoading(true);
      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character?page=${p}`);
        if (!response.ok) throw new Error('HTTP error ' + response.status);

        const data = await response.json();
        if (cancelled) return;

        // ✅ Evitamos duplicados
        if (p === 1) setCharacters(data.results);
        else setCharacters(prev => [...prev, ...data.results]);

      } catch (error) {
        if (cancelled) return;
        console.error("Error al cargar personajes:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPage(page);
    return () => { cancelled = true; };
  }, [page]);


  // Manejamos el despliegue de cada tarjeta
  const toggleDetails = (id) => {
    // Si ya está abierta, la cierra; si no, abre esa
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <>

      <Pointer />

      <Navbar />

      <div style={styles.body}>
        <h1 style={{
          color: "#5aff94",
          textShadow: "2px 2px 0 #000",
          textAlign: "center",
          marginBottom: "20px"
        }}>
          Personajes Auto 👽
        </h1>

        {/* GRID DE TARJETAS */}
        <div style={styles.grid}>
          {characters.map((character) => (
            <div
              key={character.id}
              style={{
                ...styles.card,
                ...(hoveredCard === character.id ? styles.cardHover : {})
              }}
              onMouseEnter={() => setHoveredCard(character.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img src={character.image} alt={character.name} style={styles.image} />
              <h2 style={styles.name}>{character.name}</h2>

              {/* BOTÓN QUE ABRE/CERRA LOS DETALLES */}
              <button style={styles.button} onClick={() => toggleDetails(character.id)}>
                {expandedCard === character.id ? "Ocultar detalles" : "Ver más"}
              </button>

              {/* DETALLES QUE SE DESPLIEGAN */}
              {expandedCard === character.id && (
                <div style={styles.details}>
                  <p><strong>Estado:</strong> {character.status} • <strong>Especie:</strong> {character.species}</p>
                  <p><strong>Género:</strong> {character.gender}</p>
                  <p><strong>Origen:</strong> {character.origin.name}</p>
                  <p><strong>Ubicación:</strong> {character.location.name}</p>
                  <p><strong>Episodios:</strong> {character.episode.length}</p>
                  <p><strong>Creado:</strong> {new Date(character.created).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Botón para cargar más páginas */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            style={styles.button}
            onClick={() => setPage(page + 1)}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Cargar más personajes"}
          </button>
        </div>
      </div>
    </>
  );
};

export default PersonajesAuto;
