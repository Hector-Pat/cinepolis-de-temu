const FOOD = {
  bebidas: [
    { name: 'Refresco grande', price: '$75' },
    { name: 'Agua embotellada', price: '$35' },
  ],
  comestibles: [
    { name: 'Palomitas grandes', price: '$95' },
    { name: 'Nachos con queso', price: '$110' },
  ],
  snacks: [
    { name: 'Chocolate', price: '$45' },
    { name: 'Gomitas', price: '$40' },
  ],
};

function FoodSection({ title, items }) {
  return (
    <section className="panel">
      <h3 className="panel__title">{title}</h3>
      <ul className="list">
        {items.map((i) => (
          <li key={i.name} className="list__item">
            <span className="list__name">{i.name}</span>
            <span className="list__price">{i.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Alimentos() {
  return (
    <main className="page">
      <h2 className="page__title">Alimentos</h2>

      <div className="grid2">
        <FoodSection title="Bebidas" items={FOOD.bebidas} />
        <FoodSection title="Comestibles" items={FOOD.comestibles} />
        <FoodSection title="Snacks o dulces" items={FOOD.snacks} />
      </div>
    </main>
  );
}