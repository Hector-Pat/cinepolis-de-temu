import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';
import peliculasData from '../data/peliculas.json';

export default function Cartelera({ onVerDetalle, onToggleFavorito, favoritosSet }) {
  const [peliculas, setPeliculas] = useState([]);

  useEffect(() => {
    let alive = true;

    Promise.resolve(peliculasData.slice(0, 5)).then((data) => {
      if (alive) setPeliculas(data);
    });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <main className="page">
      <h2 className="page__title">Cartelera</h2>

      <section className="grid" aria-label="Cartelera de películas">
        {peliculas.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onVerDetalle={onVerDetalle}
            onToggleFavorito={onToggleFavorito}
            isFavorito={favoritosSet.has(movie.id)}
          />
        ))}
      </section>
    </main>
  );
}