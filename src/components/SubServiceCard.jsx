import '../styles/SubServiceCard.css';

export default function SubServiceCard({ title, description, icon }) {
  return (
    <div className="sub-service-card">
      <div className="icon">{icon}</div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}
