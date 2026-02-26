import { useState } from 'react';
import Button from './Button.jsx';

const FALLBACK_IMG = 'https://via.placeholder.com/600x900?text=Poster';

export default function MovieCard({
  movie,
  onVerDetalle,
  onToggleFavorito,
  isFavorito = false,
}) {
  // Interacción dinámica 2 (useState): mostrar/ocultar descripción
  const [mostrarDescripcion, setMostrarDescripcion] = useState(false);

  return (
    <article className="card">
      <img
        className="card__img"
        src={movie.imagen}
        alt={movie.titulo}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_IMG;
        }}
      />

      <div className="card__body">
        <div className="card__top">
          <h3 className="card__title">{movie.titulo}</h3>

          <button
            type="button"
            className={`fav ${isFavorito ? 'fav--on' : ''}`}
            onClick={() => onToggleFavorito(movie.id)}
            title={isFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorito ? '★' : '☆'}
          </button>
        </div>

        <div className="card__actions">
          <Button text="Ver detalle" onClick={() => onVerDetalle(movie)} />
          <button
            type="button"
            className="linkBtn"
            onClick={() => setMostrarDescripcion((v) => !v)}
          >
            {mostrarDescripcion ? 'Ocultar descripción' : 'Mostrar descripción'}
          </button>
        </div>

        {mostrarDescripcion && (
          <p className="card__desc">{movie.descripcion}</p>
        )}
      </div>
    </article>
  );
}