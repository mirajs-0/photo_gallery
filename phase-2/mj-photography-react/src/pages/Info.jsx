import HeroSection from '../components/common/HeroSection';
import '../styles/Info.css';

const Info = () => {
  return (
    <div className="info-page">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/cover.jpg"
        title="About **Me**"
        subtitle="My Journey in Photography"
        height="50vh"
      />

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-me">
            <div className="profile-section">
              <img src="/profile.jpg" alt="Miraj Shrestha" className="profile-pic" />
            </div>
            <div className="description">
              <h2>Who I Am</h2>
              <p>
                Hello! I'm Miraj Shrestha, a passionate professional photographer based in Helsinki, Finland. With over
                10 years of experience, I've had the privilege of capturing countless moments that matter to people - from
                intimate family portraits to grand wedding celebrations.
              </p>
              <p>
                My journey in photography began as a simple hobby, but it quickly evolved into a profound passion. I
                believe that every moment has a story, and through my lens, I strive to reveal the beauty and emotion
                hidden in everyday scenes.
              </p>
              <p>
                My work spans across multiple genres including landscape photography, nature documentation, portrait
                sessions, and event coverage. Whether working in studio or on location, I approach each project with
                creativity, professionalism, and a commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="additional-info-section">
        <div className="container">
          <h2>My Approach</h2>
          <div className="additional-info">
            <div className="info-content">
              <h3>Technical Expertise</h3>
              <p>
                I utilize state-of-the-art photography equipment and post-processing techniques to ensure every image
                meets the highest standards of quality. My technical proficiency allows me to adapt to any lighting
                condition or environment.
              </p>
            </div>
            <div className="info-content">
              <h3>Creative Vision</h3>
              <p>
                Beyond technical skills, I bring a unique artistic perspective to every project. I believe in
                collaborative storytelling, working closely with clients to understand their vision and bring it to life
                through compelling imagery.
              </p>
            </div>
            <div className="info-content">
              <h3>Client Focused</h3>
              <p>
                Your satisfaction is my priority. I pride myself on professional communication, punctuality, and
                delivering exceptional results that exceed expectations. Every client receives personalized attention and
                tailored service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="experience-section">
        <div className="container">
          <h2>Experience & Skills</h2>
          <div className="experience-grid">
            <div className="experience-item">
              <h4>10+ Years</h4>
              <p>Professional Photography Experience</p>
            </div>
            <div className="experience-item">
              <h4>500+</h4>
              <p>Successful Projects Completed</p>
            </div>
            <div className="experience-item">
              <h4>1000+</h4>
              <p>Happy Clients Worldwide</p>
            </div>
            <div className="experience-item">
              <h4>Multiple</h4>
              <p>Photography Awards</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Info;
