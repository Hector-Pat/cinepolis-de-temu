import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';
import peliculasData from '../data/peliculas.json';

export default function Home({ onVerDetalle, onToggleFavorito, favoritosSet }) {
  const [peliculas, setPeliculas] = useState([]);

  useEffect(() => {
    let alive = true;

    // Simula carga "dinámica" (async) aunque sea JSON local
    Promise.resolve(peliculasData.slice(0, 4)).then((data) => {
      if (alive) setPeliculas(data);
    });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <main className="page">
      <h2 className="page__title">Recomendadas</h2>

      <section className="grid" aria-label="Películas recomendadas">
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