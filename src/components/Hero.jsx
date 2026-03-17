import '../styles/Hero.css';

export default function Hero({ title, subtitle, image }) {
  const style = {
    backgroundImage: `url(${image})`,
  };

  return (
    <section className="hero" style={style}>
      <div className="hero-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
