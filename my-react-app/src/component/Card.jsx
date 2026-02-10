import "./Card.css";

export const Card = ({ name, price, description }) => {
  return (
    <div className="card">
      <div className="card-content">
        <h2>{name}</h2>
        <p className="description">{description}</p>
        <p className="price">{price}</p>
      </div>
    </div>
  );
};
