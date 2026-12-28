function OrderSummary({ booksCount, total }) {
  return (
    <div>
      <h3>Итог заказа</h3>

      <p>Количество книг: {booksCount}</p>
      <p>Итоговая стоимость: {total} ₽</p>
    </div>
  );
}

export default OrderSummary;