import HeroSection from '../components/common/HeroSection';
import ContactForm from '../components/interactive/ContactForm';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/contact.jpg"
        title="Get in **Touch**"
        subtitle="Let's work together on your next project"
        height="50vh"
      />

      {/* Contact Section */}
      <section className="contact">
        <div className="contact-container">
          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <h2>Contact Info</h2>
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <p>Helsinki, Finland</p>
            </div>
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <p>mjphotography@gmail.com</p>
            </div>
            <div className="info-item">
              <i className="fas fa-phone"></i>
              <p>+358-456789123</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
