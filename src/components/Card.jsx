
function Card({ title, description, color, children }) {
  return (
    <div style={{ backgroundColor: color, padding: '15px', borderRadius: '10px' }}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}

export default Card;
