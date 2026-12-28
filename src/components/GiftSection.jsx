function GiftSection({
  isGift,
  onGiftChange,
  giftNote,
  onGiftNoteChange
}) {
  return (
    <div>
      <h3>Подарок</h3>

      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={event => onGiftChange(event.target.checked)}
        />
        Это подарок
      </label>

      {isGift && (
        <div>
          <label>
            Подпись на открытке:
            <textarea
              value={giftNote}
              onChange={event => onGiftNoteChange(event.target.value)}
              placeholder="Введите текст открытки"
            />
          </label>
        </div>
      )}
    </div>
  );
}

export default GiftSection;