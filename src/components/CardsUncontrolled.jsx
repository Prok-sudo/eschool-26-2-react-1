import { useState, useRef } from 'react';
import initialCards from '../data/initialCards';
import CardList from './CardList';

function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = initialCards.filter(card => {
    const search = query.toLowerCase();

    return (
      card.title.toLowerCase().includes(search) ||
      card.description.toLowerCase().includes(search)
    );
  });

  function clearSearch() {
    setQuery('');
    inputRef.current.value = '';
    inputRef.current.focus();
  }

  return (
    <section>
      <h2>Неуправляемый фильтр</h2>

      <input
        ref={inputRef}
        type="text"
        onChange={event => setQuery(event.target.value)}
        placeholder="Поиск карточек..."
      />

      <button type="button" onClick={clearSearch}>
        Очистить
      </button>

      <CardList cards={filteredCards} />
    </section>
  );
}

export default CardsUncontrolled;