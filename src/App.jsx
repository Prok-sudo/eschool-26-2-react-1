import Header from './components/Header';
import Container from './components/Container';
import Card from './components/Card';
import BookOrder from './components/BookOrder';

function App() {
  return (
    <div>
      <Header />

      <Container />

      <h2>Информационные карточки</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px',
        padding: '20px'
      }}>
        <Card title="React" description="Библиотека для создания интерфейсов" color="#dbeafe">
          <p>Изучаем компоненты</p>
        </Card>

        <Card title="JavaScript" description="Язык программирования" color="#fef3c7">
          <p>Работаем с логикой</p>
        </Card>

        <Card title="HTML" description="Язык разметки страниц" color="#fee2e2" />

        <Card title="CSS" description="Язык оформления страниц" color="#dcfce7">
          <button>Подробнее</button>
        </Card>

        <Card title="Vite" description="Инструмент сборки проекта" color="#ede9fe">
          <p>Быстрый запуск</p>
        </Card>

        <Card title="Git" description="Система контроля версий" color="#ffedd5" />
      </div>

      <BookOrder />
    </div>
  );
}

export default App;