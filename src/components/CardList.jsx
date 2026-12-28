import Card from './Card';

function CardList({ cards }) {
  if (cards.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '15px',
      padding: '20px'
    }}>
      {cards.map(card => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
}

export default CardList;