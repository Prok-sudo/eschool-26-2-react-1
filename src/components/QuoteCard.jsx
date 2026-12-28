function QuoteCard({ quote }) {
  return (
    <div>
      <blockquote>
        «{quote.quote}»
      </blockquote>

      <p>— {quote.author}</p>
    </div>
  );
}

export default QuoteCard;