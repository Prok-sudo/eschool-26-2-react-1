import { useState, useEffect, useRef } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('загрузка');
  const [requestId, setRequestId] = useState(0);

  const isFirstRequest = useRef(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchQuote() {
      setStatus('загрузка');

      try {
        let url;

        if (isFirstRequest.current) {
          url = '/api/quoteoftheday';
        } else {
          url = '/api/randomquotes';

          if (category) {
            url += `?categories=${category}`;
          }
        }

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();

        if (!data.length) {
          throw new Error('Цитата не найдена');
        }

        setQuote(data[0]);
        setStatus('готово');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setStatus(error.message);
        }
      }
    }

    fetchQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  function handleCategoryChange(value) {
    isFirstRequest.current = false;
    setCategory(value);
  }

  function getRandomQuote() {
    isFirstRequest.current = false;
    setCategory('');
    setRequestId(id => id + 1);
  }

  return (
    <section>
      <h2>Цитаты</h2>

      <CategorySelect
        value={category}
        onChange={handleCategoryChange}
      />

      <button onClick={getRandomQuote}>
        Получить случайную цитату
      </button>

      {status === 'загрузка' && <p>Загрузка...</p>}

      {status === 'готово' && quote && (
        <QuoteCard quote={quote} />
      )}

      {status !== 'загрузка' && status !== 'готово' && (
        <div>
          <p>Ошибка: {status}</p>
          <button onClick={getRandomQuote}>
            Повторить
          </button>
        </div>
      )}
    </section>
  );
}

export default Quotes;