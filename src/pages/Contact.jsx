import { useState } from 'react';
import '../styles/Contact.css';
import Hero from '../components/Hero';
export default function Contact() {
  const [formType, setFormType] = useState('creative');
  const [creativeFormData, setCreativeFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'web',
    message: ''
  });

  const [entertainmentFormData, setEntertainmentFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'speaker-rental',
    occasionType: '',
    djRequired: false,
    message: ''
  });

  const handleCreativeChange = (e) => {
    const { name, value } = e.target;
    setCreativeFormData({ ...creativeFormData, [name]: value });
  };

  const handleEntertainmentChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEntertainmentFormData({
      ...entertainmentFormData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleCreativeSubmit = (e) => {
    e.preventDefault();
    console.log('Creative Form Data:', creativeFormData);
    alert('Thank you! Your inquiry has been received. We will contact you soon.');
    setCreativeFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: 'web',
      message: ''
    });
  };

  const handleEntertainmentSubmit = (e) => {
    e.preventDefault();
    console.log('Entertainment Form Data:', entertainmentFormData);
    alert('Thank you! Your inquiry has been received. We will contact you soon.');
    setEntertainmentFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: 'speaker-rental',
      occasionType: '',
      djRequired: false,
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <Hero
        title="Contact Us"
        subtitle="Select the service you're interested in and fill out the form"
        image="https://via.placeholder.com/1600x800?text=Contact+Us"
      />

      {/* Service Type Selection */}
      <div className="service-selector">
        <button
          className={`service-btn ${formType === 'creative' ? 'active' : ''}`}
          onClick={() => setFormType('creative')}
        >
          Creative & Development Services
        </button>
        <button
          className={`service-btn ${formType === 'entertainment' ? 'active' : ''}`}
          onClick={() => setFormType('entertainment')}
        >
          Entertainment & Music Services
        </button>
      </div>

      {/* Creative Services Form */}
      {formType === 'creative' && (
        <form className="contact-form creative-form" onSubmit={handleCreativeSubmit}>
          <h2>Creative & Development Services</h2>

          <div className="form-group">
            <label htmlFor="creative-name">Full Name *</label>
            <input
              type="text"
              id="creative-name"
              name="name"
              value={creativeFormData.name}
              onChange={handleCreativeChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="creative-email">Email *</label>
            <input
              type="email"
              id="creative-email"
              name="email"
              value={creativeFormData.email}
              onChange={handleCreativeChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="creative-phone">Phone Number *</label>
            <input
              type="tel"
              id="creative-phone"
              name="phone"
              value={creativeFormData.phone}
              onChange={handleCreativeChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="creative-service">Select Service *</label>
            <select
              id="creative-service"
              name="serviceType"
              value={creativeFormData.serviceType}
              onChange={handleCreativeChange}
              required
            >
              <option value="web">Web Development</option>
              <option value="app">Mobile App Development</option>
              <option value="graphic">Graphic Design</option>
              <option value="video">Video Editing</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="creative-message">Message *</label>
            <textarea
              id="creative-message"
              name="message"
              value={creativeFormData.message}
              onChange={handleCreativeChange}
              required
              placeholder="Tell us about your project"
              rows={6}
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Inquiry
          </button>
        </form>
      )}

      {/* Entertainment Services Form */}
      {formType === 'entertainment' && (
        <form className="contact-form entertainment-form" onSubmit={handleEntertainmentSubmit}>
          <h2>Entertainment & Music Services</h2>

          <div className="form-group">
            <label htmlFor="ent-name">Full Name *</label>
            <input
              type="text"
              id="ent-name"
              name="name"
              value={entertainmentFormData.name}
              onChange={handleEntertainmentChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="ent-email">Email *</label>
            <input
              type="email"
              id="ent-email"
              name="email"
              value={entertainmentFormData.email}
              onChange={handleEntertainmentChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="ent-phone">Phone Number *</label>
            <input
              type="tel"
              id="ent-phone"
              name="phone"
              value={entertainmentFormData.phone}
              onChange={handleEntertainmentChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="ent-service">Select Service *</label>
            <select
              id="ent-service"
              name="serviceType"
              value={entertainmentFormData.serviceType}
              onChange={handleEntertainmentChange}
              required
            >
              <option value="speaker-rental">Speaker Rental</option>
              <option value="instrument-buy">Buy Musical Instruments</option>
            </select>
          </div>

          {entertainmentFormData.serviceType === 'speaker-rental' && (
            <>
              <div className="form-group">
                <label htmlFor="occasion-type">Type of Occasion *</label>
                <input
                  type="text"
                  id="occasion-type"
                  name="occasionType"
                  value={entertainmentFormData.occasionType}
                  onChange={handleEntertainmentChange}
                  required
                  placeholder="e.g., Wedding, Corporate Event, Party"
                />
              </div>

              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="dj-required"
                  name="djRequired"
                  checked={entertainmentFormData.djRequired}
                  onChange={handleEntertainmentChange}
                />
                <label htmlFor="dj-required">Do you need a DJ?</label>
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="ent-message">Additional Details *</label>
            <textarea
              id="ent-message"
              name="message"
              value={entertainmentFormData.message}
              onChange={handleEntertainmentChange}
              required
              placeholder="Tell us more about your requirements"
              rows={6}
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
