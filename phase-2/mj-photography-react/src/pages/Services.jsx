import HeroSection from '../components/common/HeroSection';
import Card from '../components/common/Card';
import ServiceBooking from '../components/interactive/ServiceBooking';
import Button from '../components/common/Button';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Portrait Photography',
      description:
        'Individual or family portraits captured in natural light or professional studio setups to bring out the best in you.',
      image: '/portrait1.jpg',
      price: 250
    },
    {
      id: 2,
      title: 'Event Photography',
      description:
        'Special occasions deserve to be remembered. I document events with a blend of candid and posed shots.',
      image: '/event2.jpg',
      price: 500
    },
    {
      id: 3,
      title: 'Nature & Landscape',
      description:
        'Stunning outdoor photography for publications, décor, or personal collections that celebrate the beauty of our world.',
      image: '/landscape2.jpg',
      price: 300
    },
    {
      id: 4,
      title: 'Wedding Photography',
      description:
        'Your special day deserves exceptional photography. I capture every emotional moment and beautiful detail.',
      image: '/event1.jpg',
      price: 1200
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/service.jpg"
        title="Photography **Services**"
        subtitle="Capturing Your Stories with Timeless Images"
        description="From personal portraits to professional projects, I provide customized photography services that bring your vision to life."
        height="50vh"
      />

      {/* Services */}
      <section className="services">
        <div className="container">
          <h2>What I Offer</h2>
          <div className="services-grid">
            {services.map((service) => (
              <Card
                key={service.id}
                title={service.title}
                image={service.image}
                content={service.description}
                footer={
                  <div className="service-footer">
                    <span className="price">${service.price}</span>
                    <Button text="Learn More" variant="tertiary" size="small" />
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="booking-section">
        <div className="container">
          <h2>Book Your Session</h2>
          <ServiceBooking />
        </div>
      </section>
    </div>
  );
};

export default Services;
