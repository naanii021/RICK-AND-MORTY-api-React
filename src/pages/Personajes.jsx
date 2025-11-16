import React from 'react';

function TarjetaPersonajes({ nombre, imagen }) {
    return (
        <div className='tarjeta-personaje'>
            <h2>{nombre}</h2>
            <img src={imagen} alt={nombre} />
        </div>
    );
}

export default TarjetaPersonajes;
