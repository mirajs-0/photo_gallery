import HeroSection from '../components/common/HeroSection';
import GalleryFilter from '../components/interactive/GalleryFilter';
import '../styles/Gallery.css';

const Gallery = () => {
  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="/cover.jpg"
        title="Gallery"
        subtitle="Explore My Photography Collections"
        description="A curated selection of my best work across different categories"
        height="50vh"
      />

      {/* Gallery Filter Section */}
      <section className="gallery-section">
        <div className="container">
          <GalleryFilter />
        </div>
      </section>
    </div>
  );
};

export default Gallery;
