import '../styles/ServiceCard.css';

export default function ServiceCard({ title, description, image, onReadMore }) {
  return (
    <div className="service-card">
      <img src={image} alt={title} className="service-card-image" />
      <div className="service-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="read-more-btn" onClick={onReadMore}>
          Read More
        </button>
      </div>
    </div>
  );
}
