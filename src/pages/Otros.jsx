const OTROS = [
  { title: 'Promoción 2x1', desc: 'Válido de lunes a jueves en funciones seleccionadas.' },
  { title: 'Membresía', desc: 'Acumula puntos y obtén descuentos en boletos y dulcería.' },
  { title: 'Preventas', desc: 'Compra antes que nadie para estrenos populares.' },
  { title: 'Formatos especiales', desc: 'IMAX, 4DX y salas premium (según disponibilidad).' },
];

export default function Otros() {
  return (
    <main className="page">
      <h2 className="page__title">Otros</h2>

      <section className="grid2" aria-label="Sección otros">
        {OTROS.map((x) => (
          <article key={x.title} className="panel">
            <h3 className="panel__title">{x.title}</h3>
            <p className="panel__text">{x.desc}</p>
          </article>
        ))}
      </section>
    </main>
  );
}