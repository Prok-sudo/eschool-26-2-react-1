function TimerControls({
  isRunning,
  onToggle,
  onForward,
  onBackward,
  onReset
}) {
  return (
    <div>
      <button onClick={onToggle}>
        {isRunning ? 'Стоп' : 'Старт'}
      </button>

      <button onClick={onForward}>
        +5 сек
      </button>

      <button onClick={onBackward}>
        −5 сек
      </button>

      <button onClick={onReset}>
        Сброс
      </button>
    </div>
  );
}

export default TimerControls;