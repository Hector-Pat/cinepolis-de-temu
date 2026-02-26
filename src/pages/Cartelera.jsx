import MovieCard from '../components/MovieCard.jsx';

const MOVIES = [
  {
    id: 101,
    title: 'Oppenheimer',
    image:
      'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
    synopsis:
      'La historia del desarrollo de la bomba atómica y el impacto humano y político de su creación.',
  },
  {
    id: 102,
    title: 'The Batman',
    image:
      'https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg',
    synopsis:
      'Batman investiga una cadena de corrupción en Gotham mientras persigue a un asesino serial.',
  },
  {
    id: 103,
    title: 'Guardians of the Galaxy Vol. 3',
    image:
      'https://upload.wikimedia.org/wikipedia/en/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg',
    synopsis:
      'Los Guardianes enfrentan una misión peligrosa para salvar a uno de los suyos.',
  },
  {
    id: 104,
    title: 'Kung Fu Panda 4',
    image:
      'https://upload.wikimedia.org/wikipedia/en/7/7f/Kung_Fu_Panda_4_poster.jpg',
    synopsis:
      'Po se enfrenta a una nueva amenaza mientras busca a su sucesor como Guerrero Dragón.',
  },
  {
    id: 1,
    title: 'Godzilla x Kong: The New Empire',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Godzilla_vs._Kong_Logo.png',
    synopsis:
      'Dos titanes se unen contra una amenaza que podría cambiar el equilibrio del planeta.',
  },
];

export default function Cartelera({ onVerDetalle }) {
  return (
    <main className="page">
      <h2 className="page__title">Cartelera</h2>

      <section
        className="grid"
        aria-label="Cartelera de películas"
      >
        {MOVIES.map((m) => (
          <MovieCard key={m.id} title={m.title} image={m.image} onVerDetalle={() => onVerDetalle(m)} />
        ))}
      </section>
    </main>
  );
}