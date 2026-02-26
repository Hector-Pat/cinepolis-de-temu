import { useMemo, useState } from 'react';

import Header from './components/Header.jsx';

import Home from './pages/Home.jsx';
import Cartelera from './pages/Cartelera.jsx';
import Alimentos from './pages/Alimentos.jsx';
import Otros from './pages/Otros.jsx';
import Detalle from './pages/Detalle.jsx';

export default function App() {
  const [vistaActual, setVistaActual] = useState('home');
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [vistaAnterior, setVistaAnterior] = useState('home');

  // Interacción dinámica 1 (useState): favoritos (lista de ids)
  const [favoritos, setFavoritos] = useState([]);

  const favoritosSet = useMemo(() => new Set(favoritos), [favoritos]);

  const irA = (vista) => {
    setVistaAnterior(vistaActual);
    setVistaActual(vista);
  };

  const verDetalle = (movie) => {
    setPeliculaSeleccionada(movie);
    setVistaAnterior(vistaActual);
    setVistaActual('detalle');
  };

  const volver = () => {
    setVistaActual(vistaAnterior || 'home');
  };

  const toggleFavorito = (movieId) => {
    setFavoritos((prev) => {
      if (prev.includes(movieId)) return prev.filter((id) => id !== movieId);
      return [...prev, movieId];
    });
  };

  return (
    <div className="app">
      <Header
        vistaActual={vistaActual}
        cambiarVista={irA}
        favoritosCount={favoritos.length}
      />

      {vistaActual === 'home' && (
        <Home
          onVerDetalle={verDetalle}
          onToggleFavorito={toggleFavorito}
          favoritosSet={favoritosSet}
        />
      )}

      {vistaActual === 'cartelera' && (
        <Cartelera
          onVerDetalle={verDetalle}
          onToggleFavorito={toggleFavorito}
          favoritosSet={favoritosSet}
        />
      )}

      {vistaActual === 'alimentos' && <Alimentos />}
      {vistaActual === 'otros' && <Otros />}

      {vistaActual === 'detalle' && (
        <Detalle
          movie={peliculaSeleccionada}
          onBack={volver}
          isFavorito={peliculaSeleccionada ? favoritosSet.has(peliculaSeleccionada.id) : false}
          onToggleFavorito={() => {
            if (peliculaSeleccionada) toggleFavorito(peliculaSeleccionada.id);
          }}
        />
      )}
    </div>
  );
}