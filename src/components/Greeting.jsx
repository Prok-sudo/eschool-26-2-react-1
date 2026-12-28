
function Greeting({ name, changed }) {
  return (
    <div>
      {changed ? (
        <h2>Привет, ты {name}!</h2>
      ) : (
        <h2>Привет, {name}!</h2>
      )}
    </div>
  );
}

export default Greeting;
