import HeroSection from '../components/common/HeroSection';
import ImageCard from '../components/common/ImageCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import '../styles/Home.css';

const Home = () => {
  const featuredWorks = [
    {
      id: 1,
      title: 'Landscapes',
      url: '/landscape2.jpg',
      category: 'Landscape'
    },
    {
      id: 2,
      title: 'Nature',
      url: '/nature5.jpg',
      category: 'Nature'
    },
    {
      id: 3,
      title: 'Portraits',
      url: '/portrait1.jpg',
      category: 'Portrait'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/cover.jpg"
        title="Hi, I'm **Miraj Shrestha**"
        subtitle="Professional Photographer • Storyteller • Dreamer"
        description="Through my lens, I capture fleeting moments and turn them into timeless stories. From breathtaking landscapes to intimate portraits, I strive to reveal beauty in every frame."
        buttons={[
          { text: 'Explore My Work', variant: 'primary', href: '/gallery' },
          { text: 'Book a Session', variant: 'secondary', href: '/contact' }
        ]}
      />

      {/* Featured Works */}
      <section className="featured-gallery-home">
        <h2>Featured Works</h2>
        <div className="gallery-grid-home">
          {featuredWorks.map((work) => (
            <ImageCard
              key={work.id}
              image={work}
              title={work.title}
              category={work.category}
              variant="featured"
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          I'm a passionate photographer with a love for capturing the beauty of our world. Whether it's a
          serene landscape, the details of nature, or the emotions in a portrait, my goal is to create
          timeless images that tell a story.
        </p>
        <Button text="Learn More" variant="primary" href="/info" />
      </section>

      {/* CTA Section */}
      <section
        className="cta"
        style={{
          backgroundImage: 'url(/worktogether.png)'
        }}
      >
        <div className="cta-overlay"></div>
        <div className="cta-content">
          <h2>Let's Work Together</h2>
          <p>Looking for professional photography for your special moments or projects?</p>
          <Button text="Get in Touch" variant="secondary" href="/contact" />
        </div>
      </section>
    </div>
  );
};

export default Home;
