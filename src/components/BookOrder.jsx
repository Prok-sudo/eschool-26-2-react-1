import { useState } from 'react';
import initialBooks from '../data/initialBooks';

import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState('pickup');
  const [address, setAddress] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [point, setPoint] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  function handleBookChange(id, patch) {
    setBooks(previousBooks =>
      previousBooks.map(book =>
        book.id === id ? { ...book, ...patch } : book
      )
    );
    setSent(false);
  }

  function resetOrder() {
    setBooks(initialBooks.map(book => ({ ...book })));
    setDelivery('pickup');
    setAddress('');
    setGiftWrap(false);
    setPoint('');
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  }

  const booksCount = books.reduce(
    (sum, book) => sum + book.qty,
    0
  );

  const total = books.reduce((sum, book) => {
    const coverPrice =
      book.type === 'paper' && book.cover === 'hard' ? 200 : 0;

    return sum + book.qty * (book.price + coverPrice);
  }, 0) + (delivery === 'courier' && giftWrap ? 100 : 0);

  const order = {
    books,
    delivery,
    address,
    giftWrap,
    point,
    isGift,
    giftNote,
    booksCount,
    total
  };

  function updateOrder(setter, value) {
    setter(value);
    setSent(false);
  }

  return (
    <section>
      <h2>Заказ книг</h2>

      <div>
        {books.map(book => (
          <BookCard
            key={book.id}
            book={book}
            onChange={patch => handleBookChange(book.id, patch)}
          />
        ))}
      </div>

      <DeliveryOptions
        delivery={delivery}
        onDeliveryChange={value => updateOrder(setDelivery, value)}
        address={address}
        onAddressChange={value => updateOrder(setAddress, value)}
        giftWrap={giftWrap}
        onGiftWrapChange={value => updateOrder(setGiftWrap, value)}
        point={point}
        onPointChange={value => updateOrder(setPoint, value)}
      />

      <GiftSection
        isGift={isGift}
        onGiftChange={value => updateOrder(setIsGift, value)}
        giftNote={giftNote}
        onGiftNoteChange={value => updateOrder(setGiftNote, value)}
      />

      <OrderSummary
        booksCount={booksCount}
        total={total}
      />

      <button
        disabled={booksCount === 0}
        onClick={() => setSent(true)}
      >
        Оформить заказ
      </button>

      <button onClick={resetOrder}>
        Сбросить
      </button>

      {sent && (
        <div>
          <h3>Заказ отправлен!</h3>
          <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}

export default BookOrder;