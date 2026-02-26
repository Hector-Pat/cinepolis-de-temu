import { useState } from 'react';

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

  return (
    <div className="app">
      <Header vistaActual={vistaActual} cambiarVista={irA} />

      {vistaActual === 'home' && <Home cambiarVista={irA} onVerDetalle={verDetalle} />}
      {vistaActual === 'cartelera' && <Cartelera cambiarVista={irA} onVerDetalle={verDetalle} />}
      {vistaActual === 'alimentos' && <Alimentos />}
      {vistaActual === 'otros' && <Otros />}
      {vistaActual === 'detalle' && (
        <Detalle movie={peliculaSeleccionada} onBack={volver} />
      )}
    </div>
  );
}