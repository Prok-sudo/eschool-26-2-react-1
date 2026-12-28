
import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const names = [
  'Алексей',
  'Дмитрий',
  'Максим',
  'Андрей',
  'Иван',
  'Александр',
  'Никита',
  'Артём'
];

function getRandomName(currentName) {
  const availableNames = names.filter(name => name !== currentName);

  const randomIndex = Math.floor(Math.random() * availableNames.length);

  return availableNames[randomIndex];
}

function Container() {
  const [name, setName] = useState(() => getRandomName(''));
  const [changed, setChanged] = useState(false);

  function changeName() {
    setName(previousName => getRandomName(previousName));
    setChanged(true);
  }

  return (
    <section>
      <Greeting name={name} changed={changed} />
      <NameChangeButton onNameChange={changeName} />
    </section>
  );
}

export default Container;
