import { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import SubServiceCard from '../components/SubServiceCard';
import Hero from '../components/Hero';
import '../styles/Services.css';

export default function Services() {
  const [expandedService, setExpandedService] = useState(null);

  const mainServices = [
    {
      id: 1,
      title: 'Creative & Development Services',
      description: 'Professional solutions for web, app, graphic design, and video editing.',
      image: 'https://via.placeholder.com/400x250?text=Creative+Services'
    },
    {
      id: 2,
      title: 'Entertainment & Music Services',
      description: 'High-quality speaker rentals and premium musical instruments for sale.',
      image: 'https://via.placeholder.com/400x250?text=Entertainment+Services'
    }
  ];

  const subServices = {
    1: [
      {
        id: 'web',
        title: 'Web Development',
        description: 'Custom, responsive websites built with modern technologies. From concept to deployment, we create digital experiences that drive results.',
        icon: '💻'
      },
      {
        id: 'app',
        title: 'Mobile App Development',
        description: 'iOS and Android applications designed for performance and user engagement. Native and cross-platform solutions available.',
        icon: '📱'
      },
      {
        id: 'graphic',
        title: 'Graphic Design',
        description: 'Eye-catching designs for branding, marketing materials, and digital assets. Using Canva and professional design tools.',
        icon: '🎨'
      },
      {
        id: 'video',
        title: 'Video Editing',
        description: 'Professional video editing services using Canva and industry-standard tools. Transform your content into compelling stories.',
        icon: '🎬'
      }
    ],
    2: [
      {
        id: 'speakers',
        title: 'Speaker Rentals',
        description: 'Premium audio equipment for events, parties, and corporate gatherings. Professional-grade speakers with technical support.',
        icon: '🔊'
      },
      {
        id: 'dj',
        title: 'DJ Equipment',
        description: 'Complete DJ setups and equipment rental for your special occasions. We provide setup and technical assistance.',
        icon: '🎧'
      },
      {
        id: 'instruments',
        title: 'Musical Instruments',
        description: 'Wide selection of quality musical instruments for purchase. From beginner to professional-level equipment.',
        icon: '🎸'
      },
      {
        id: 'accessories',
        title: 'Sound Accessories',
        description: 'Microphones, cables, stands, and other professional audio accessories. Complete your setup with our premium selection.',
        icon: '🔌'
      }
    ]
  };

  const handleReadMore = (serviceId) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <div className="services-page">
      <Hero
        title="Our Services"
        subtitle="Affordable, professional solutions tailored to your needs"
        image="https://via.placeholder.com/1600x800?text=Services"
      />

      <section className="main-services">
        <div className="services-grid">
          {mainServices.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              onReadMore={() => handleReadMore(service.id)}
            />
          ))}
        </div>
      </section>

      {/* Service Details */}
      {expandedService && (
        <section className="service-details">
          <div className="details-container">
            <h2>{mainServices.find(s => s.id === expandedService)?.title}</h2>
            <div className="sub-services-grid">
              {subServices[expandedService]?.map((subService) => (
                <SubServiceCard
                  key={subService.id}
                  title={subService.title}
                  description={subService.description}
                  icon={subService.icon}
                />
              ))}
            </div>
            <button
              className="close-details-btn"
              onClick={() => setExpandedService(null)}
            >
              Close Details
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
