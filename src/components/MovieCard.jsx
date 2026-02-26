import Button from './Button.jsx';

export default function MovieCard({ title, image, onVerDetalle }) {
  return (
    <article className="card">
      <img
        className="card__img"
        src={image}
        alt={title}
        onError={(e) => {
        e.currentTarget.src =
            'https://via.placeholder.com/600x900?text=Poster';
        }}
        />
      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <Button text="Ver detalle" onClick={onVerDetalle} />
      </div>
    </article>
  );
}