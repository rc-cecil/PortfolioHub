import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import '../styles/Home.css';

export default function Home() {
  const teamMembers = [
    {
      id: 1,
      name: 'Kwabena Sarfo',
      role: 'Creative Director',
      image: 'https://via.placeholder.com/200?text=Kwabena+Sarfo'
    },
    {
      id: 2,
      name: 'Robert Clottey',
      role: 'Lead Developer',
      image: 'https://via.placeholder.com/200?text=Robert+Clottey'
    },
    {
      id: 3,
      name: 'Eyram Avornyo',
      role: 'Entertainment Specialist',
      image: 'https://via.placeholder.com/200?text=Eyram+Avornyo'
    },
    {
      id: 4,
      name: 'Irene Edufuah',
      role: 'Project Manager',
      image: 'https://via.placeholder.com/200?text=Irene+Edufuah'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <Hero
        title="Welcome to PortfolioHub"
        subtitle="Your One-Stop Solution for Creative and Technical Excellence"
        image="https://via.placeholder.com/1600x800?text=Welcome+to+PortfolioHub"
      />

      {/* About Us Section */}
      <section className="about-section">
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            PortfolioHub is a dynamic company dedicated to delivering high-quality design,
            development, and entertainment services at affordable prices. We believe in transforming
            ideas into reality with creativity, innovation, and technical expertise.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="section-card">
          <h2>Our Vision</h2>
          <p>
            To be the leading provider of creative and technical solutions that empower businesses
            and individuals to achieve their digital and artistic goals, fostering growth and innovation
            in every project we undertake.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="section-card">
          <h2>Our Mission</h2>
          <p>
            We are committed to delivering exceptional quality services that exceed expectations.
            Our mission is to provide affordable, innovative solutions in web and app development,
            graphic design, video editing, entertainment rentals, and musical instrument sales,
            ensuring every client's vision comes to life.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <h2>Our Team</h2>
        <p className="team-intro">
          Meet the talented professionals behind our success
        </p>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <img src={member.image} alt={member.name} className="team-image" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Summary Section */}
      <section className="services-summary-section">
        <h2>What We Offer</h2>
        <div className="services-summary-grid">
          <div className="summary-card">
            <h3>Creative Services</h3>
            <ul>
              <li>Web Development</li>
              <li>Mobile App Development</li>
              <li>Graphic Design</li>
              <li>Video Editing</li>
            </ul>
          </div>
          <div className="summary-card">
            <h3>Entertainment Services</h3>
            <ul>
              <li>Speaker Rentals</li>
              <li>Musical Instruments Sales</li>
              <li>Event Sound Solutions</li>
              <li>Professional Equipment</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Let's bring your vision to life with our expert services</p>
        <Link to="/contact" className="cta-btn">
          Contact Us Today
        </Link>
      </section>
    </div>
  );
}
