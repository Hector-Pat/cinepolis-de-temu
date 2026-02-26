import MovieCard from '../components/MovieCard.jsx';

const FEATURED = [
  {
    id: 1,
    title: 'Interstellar',
    image:
      'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    synopsis:
      'Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
  },
  {
    id: 2,
    title: 'Spider-Man: Into the Spider-Verse',
    image:
      'https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png',
    synopsis:
      'Miles Morales descubre que no es el único Spider-Man y se une a otros para salvar el multiverso.',
  },
  {
    id: 3,
    title: 'Dune: Part Two',
    image:
      'https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg',
    synopsis:
      'Paul Atreides une fuerzas con los Fremen para enfrentar el poder del Imperio.',
  },
  {
    id: 4,
    title: 'Inside Out 2',
    image:
      'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg',
    synopsis:
      'Riley enfrenta nuevos cambios y emociones aparecen para complicar su vida adolescente.',
  },
];

export default function Home({ onVerDetalle }) {
  return (
    <main className="page">
      <h2 className="page__title">Recomendadas</h2>
      <section className="grid" aria-label="Películas recomendadas">
        {FEATURED.map((m) => (
          <MovieCard key={m.id} title={m.title} image={m.image} onVerDetalle={() => onVerDetalle(m)} />
        ))}
      </section>
    </main>
  );
}