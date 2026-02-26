export default function Header({ vistaActual, cambiarVista }) {
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">Cinepolis de Temu</h1>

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