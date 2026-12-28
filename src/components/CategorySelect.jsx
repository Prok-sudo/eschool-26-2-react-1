function CategorySelect({ value, onChange }) {
  return (
    <div>
      <label htmlFor="quote-category">
        Категория цитаты:
      </label>

      <select
        id="quote-category"
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        <option value="">Любая</option>
        <option value="wisdom">Мудрость</option>
        <option value="life">Жизнь</option>
        <option value="love">Любовь</option>
        <option value="humor">Юмор</option>
        <option value="success">Успех</option>
        <option value="courage">Смелость</option>
        <option value="happiness">Счастье</option>
      </select>
    </div>
  );
}

export default CategorySelect;