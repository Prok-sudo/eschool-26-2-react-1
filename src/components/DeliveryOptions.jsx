function DeliveryOptions({
  delivery,
  onDeliveryChange,
  address,
  onAddressChange,
  giftWrap,
  onGiftWrapChange,
  point,
  onPointChange
}) {
  const pickupPoints = [
    'ул. Ленина, 10',
    'ул. Мира, 25',
    'ул. Центральная, 5'
  ];

  return (
    <div>
      <h3>Способ получения заказа</h3>

      <label>
        <input
          type="radio"
          name="delivery"
          value="pickup"
          checked={delivery === 'pickup'}
          onChange={event => onDeliveryChange(event.target.value)}
        />
        Самовывоз
      </label>

      <label>
        <input
          type="radio"
          name="delivery"
          value="courier"
          checked={delivery === 'courier'}
          onChange={event => onDeliveryChange(event.target.value)}
        />
        Курьерская доставка
      </label>

      {delivery === 'courier' && (
        <div>
          <label>
            Адрес доставки:
            <input
              type="text"
              value={address}
              onChange={event => onAddressChange(event.target.value)}
              placeholder="Введите адрес"
            />
          </label>

          <label>
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={event => onGiftWrapChange(event.target.checked)}
            />
            Подарочная упаковка (+100 ₽)
          </label>
        </div>
      )}

      {delivery === 'pickup' && (
        <div>
          <label>
            Пункт выдачи:
            <select
              value={point}
              onChange={event => onPointChange(event.target.value)}
            >
              <option value="">Выберите пункт выдачи</option>

              {pickupPoints.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

export default DeliveryOptions;