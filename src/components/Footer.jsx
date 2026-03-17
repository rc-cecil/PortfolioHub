import '../styles/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>PortfolioHub</h3>
          <p>Your trusted partner for creative and technical solutions.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@portfoliohub.com</p>
          <p>Phone: (555) 123-4567</p>
          <p>Address: 123 Business St, City, ST 12345</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} PortfolioHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
