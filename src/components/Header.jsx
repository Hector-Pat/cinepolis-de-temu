export default function Header({ vistaActual, cambiarVista, favoritosCount = 0 }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <h1 className="header__title">Cinepolis de temu</h1>
          <span className="badge" title="Películas favoritas">
            ⭐ {favoritosCount}
          </span>
        </div>

        <nav className="nav">
          <span
            className={`nav__item ${vistaActual === 'home' ? 'nav__item--active' : ''}`}
            onClick={() => cambiarVista('home')}
            role="button"
            tabIndex={0}
          >
            Inicio
          </span>

          <span
            className={`nav__item ${vistaActual === 'cartelera' ? 'nav__item--active' : ''}`}
            onClick={() => cambiarVista('cartelera')}
            role="button"
            tabIndex={0}
          >
            Cartelera
          </span>

          <span
            className={`nav__item ${vistaActual === 'alimentos' ? 'nav__item--active' : ''}`}
            onClick={() => cambiarVista('alimentos')}
            role="button"
            tabIndex={0}
          >
            Alimentos
          </span>

          <span
            className={`nav__item ${vistaActual === 'otros' ? 'nav__item--active' : ''}`}
            onClick={() => cambiarVista('otros')}
            role="button"
            tabIndex={0}
          >
            Otros
          </span>
        </nav>
      </div>
    </header>
  );
}