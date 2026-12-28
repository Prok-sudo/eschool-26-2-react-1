function BookCard({ book, onChange }) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>Автор: {book.author}</p>
      <p>Цена: {book.price} ₽</p>

      <p>
        Тип книги:
        <select
          value={book.type}
          onChange={event => {
            const type = event.target.value;

            onChange({
              type,
              ...(type === 'paper' && !book.cover
                ? { cover: 'soft' }
                : {})
            });
          }}
        >
          <option value="paper">Бумажная</option>
          <option value="ebook">Электронная</option>
        </select>
      </p>

      {book.type === 'paper' && (
        <p>
          Обложка:
          <select
            value={book.cover || 'soft'}
            onChange={event => onChange({ cover: event.target.value })}
          >
            <option value="soft">Мягкая (+0 ₽)</option>
            <option value="hard">Твёрдая (+200 ₽)</option>
          </select>
        </p>
      )}

      <div>
        <button
          type="button"
          disabled={book.qty === 0}
          onClick={() => onChange({ qty: Math.max(0, book.qty - 1) })}
        >
          −
        </button>

        <span> {book.qty} </span>

        <button
          type="button"
          onClick={() => onChange({ qty: book.qty + 1 })}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default BookCard;