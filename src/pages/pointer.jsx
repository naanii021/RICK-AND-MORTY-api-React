import { useEffect, useState } from 'react'
import Pistola from '../assets/pistola.png'

function pointer() {
  const [enabled, setEnabled] = useState(true); // como si fuera una variable false = boolean

  const [position, setPosition] = useState({ x: 10, y: 10 }); // estado para la posicion del mouse
  useEffect(() => { 
    console.log('enabled cambió:', enabled);

    const handleMouseMove = (event) => { // funcion para manejar el movimiento del mouse
      const { clientX, clientY } = event; // obtenemos las coordenadas del mouse
      setPosition({ x: clientX, y: clientY }); // actualizamos el estado de la posicion
      console.log('posicion del mouse:', clientX, clientY);
    }
    if (enabled) {
      window.addEventListener('mousemove', handleMouseMove); // agregamos el event listener para el movimiento del mouse lo escuchamos
    } 
    return () => {
      window.removeEventListener('mousemove', handleMouseMove); // limpiamos el event listener cuando el componente se desmonta o cuando enabled cambia
    } // funcion de limpieza 
  }, [enabled]); // se ejecuta cada vez que enabled cambia

// tarea: integrarlo en el proyecto de rick y morty 

  return (
    <>
    {/*creamos una bolita  */}{/* transform: movemos la bolita a la posicion del mouse */}
    <div style={{
        width: '90px',
        height: '90px',
        backgroundColor: 'transparent', // Fondo invisible
        backgroundImage: `url(${Pistola})`, 
        backgroundSize: 'contain', 
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        borderRadius: '0', 
        transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`, 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        zIndex: 9999,
        pointerEvents: 'none', 
      }} aria-hidden="true" ></div>

    </>
  )
}

export default pointer;
