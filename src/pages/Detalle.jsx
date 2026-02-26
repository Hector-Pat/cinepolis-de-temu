import Button from '../components/Button.jsx';

const FALLBACK = {
  title: 'Película no seleccionada',
  image: 'https://via.placeholder.com/900x500?text=Selecciona+una+pelicula',
  synopsis: 'Regresa y selecciona una película para ver su detalle.',
};

export default function Detalle({ movie, onBack }) {
  const data = movie || FALLBACK;

  return (
    <main className="page">
      <div className="detail">
        <div className="detail__top">
          <h2 className="page__title">{data.title}</h2>
          <Button text="Volver" onClick={onBack} variant="secondary" />
        </div>

        <img className="detail__img" src={data.image} alt={data.title} />

        <p className="detail__text">{data.synopsis}</p>
      </div>
    </main>
  );
}