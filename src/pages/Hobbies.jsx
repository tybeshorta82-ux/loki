import { Link } from 'react-router-dom';

const Hobbies = () => {
  const hobbies = [
    { id: 1, name: "playing chess" },
    { id: 2, name: "reading book" },
    { id: 3, name: "playing soccer" },
    { id: 4, name: "watching" }
  ];

  return (
    <div className="page hobbies-grid">
      {hobbies.map(h => (
        <div key={h.id} className="hobby-card">
          <p>{h.name}</p>
          <Link to={`/hobbies/${h.id}`} className="show-more">show more</Link>
        </div>
      ))}
    </div>
  );
};

export default Hobbies;