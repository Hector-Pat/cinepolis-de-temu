import { useState } from 'react';
import Button from '../components/Button.jsx';

const FALLBACK = {
  titulo: 'Película no seleccionada',
  imagen: 'https://via.placeholder.com/900x500?text=Selecciona+una+pelicula',
  descripcion: 'Regresa y selecciona una película para ver su detalle.',
};

export default function Detalle({ movie, onBack, isFavorito, onToggleFavorito }) {
  const data = movie || FALLBACK;

  // Formulario controlado (useState)
  const [nombre, setNombre] = useState('');
  const [cantidadBoletos, setCantidadBoletos] = useState(1);
  const [mensaje, setMensaje] = useState('');

  const manejarCompra = (e) => {
    e.preventDefault();

    setMensaje(
      `Gracias ${nombre}, compraste ${cantidadBoletos} boleto(s) para "${data.titulo}".`,
    );

    setNombre('');
    setCantidadBoletos(1);
  };

  return (
    <main className="page">
      <div className="detail">
        <div className="detail__top">
          <h2 className="page__title">{data.titulo}</h2>

          <div className="detail__topActions">
            {movie && (
              <button
                type="button"
                className={`fav ${isFavorito ? 'fav--on' : ''}`}
                onClick={onToggleFavorito}
                title={isFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              >
                {isFavorito ? '★ Favorito' : '☆ Favorito'}
              </button>
            )}
            <Button text="Volver" onClick={onBack} variant="secondary" />
          </div>
        </div>

        <img className="detail__img" src={data.imagen} alt={data.titulo} />
        <p className="detail__text">{data.descripcion}</p>

        <hr className="hr" />

        <h3 className="sectionTitle">Comprar boletos</h3>

        <form className="form" onSubmit={manejarCompra}>
          <label className="form__label">
            Nombre:
            <input
              className="form__input"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              placeholder="Escribe tu nombre"
            />
          </label>

          <label className="form__label">
            Cantidad de boletos:
            <input
              className="form__input"
              type="number"
              min="1"
              value={cantidadBoletos}
              onChange={(e) => setCantidadBoletos(Number(e.target.value))}
              required
            />
          </label>

          <button type="submit" className="btn btn--secondary">
            Comprar
          </button>
        </form>

        {mensaje && <p className="success">{mensaje}</p>}
      </div>
    </main>
  );
}