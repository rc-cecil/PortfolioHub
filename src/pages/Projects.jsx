import '../styles/Projects.css';
import Hero from '../components/Hero';

export default function Projects() {
  const projectCategories = [
    {
      id: 1,
      title: 'Web Development',
      images: [
        'https://via.placeholder.com/300x200?text=Web+Project+1',
        'https://via.placeholder.com/300x200?text=Web+Project+2',
        'https://via.placeholder.com/300x200?text=Web+Project+3',
      ]
    },
    {
      id: 2,
      title: 'Mobile Applications',
      images: [
        'https://via.placeholder.com/300x200?text=App+Project+1',
        'https://via.placeholder.com/300x200?text=App+Project+2',
        'https://via.placeholder.com/300x200?text=App+Project+3',
      ]
    },
    {
      id: 3,
      title: 'Graphic Design',
      images: [
        'https://via.placeholder.com/300x200?text=Design+Project+1',
        'https://via.placeholder.com/300x200?text=Design+Project+2',
        'https://via.placeholder.com/300x200?text=Design+Project+3',
      ]
    },
    {
      id: 4,
      title: 'Video Editing',
      images: [
        'https://via.placeholder.com/300x200?text=Video+Project+1',
        'https://via.placeholder.com/300x200?text=Video+Project+2',
        'https://via.placeholder.com/300x200?text=Video+Project+3',
      ]
    },
    {
      id: 5,
      title: 'Event Sound Setup',
      images: [
        'https://via.placeholder.com/300x200?text=Event+1',
        'https://via.placeholder.com/300x200?text=Event+2',
        'https://via.placeholder.com/300x200?text=Event+3',
      ]
    }
  ];

  return (
    <div className="projects-page">
      <Hero
        title="Our Projects"
        subtitle="A showcase of our creative and technical work across various domains"
        image="https://via.placeholder.com/1600x800?text=Projects"
      />

      {projectCategories.map((category) => (
        <section key={category.id} className="project-category">
          <h2>{category.title}</h2>
          <div className="projects-grid">
            {category.images.map((image, index) => (
              <div key={index} className="project-item">
                <img src={image} alt={`${category.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
