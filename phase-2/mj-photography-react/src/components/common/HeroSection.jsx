import React, { useEffect, useState } from 'react';
import Button from './Button';
import '../../styles/HeroSection.css';

const HeroSection = ({
  backgroundImage,
  title,
  subtitle,
  description,
  buttons = [],
  overlayOpacity = 0.3,
  height = '90vh'
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!backgroundImage) {
      setImageLoaded(false);
      return;
    }
    const img = new Image();
    img.src = backgroundImage;
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(false);
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [backgroundImage]);

  const sectionClass = `hero-section ${imageLoaded ? 'has-bg' : 'no-bg'}`;
  const backgroundStyle = imageLoaded
    ? {
        backgroundImage: `url(${backgroundImage})`,
        minHeight: height,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    : { minHeight: height };

  return (
    <section className={sectionClass} style={backgroundStyle}>
      <div className="hero-overlay" style={{ opacity: overlayOpacity }} />

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            {title.split('**').map((part, i) =>
              i % 2 === 1 ? (
                <span key={i} className="highlight">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </h1>

          {subtitle && <h2 className="hero-subtitle">{subtitle}</h2>}

          {description && <p className="hero-description">{description}</p>}

          {buttons.length > 0 && (
            <div className="hero-buttons">
              {buttons.map((btn, idx) => (
                <Button
                  key={idx}
                  text={btn.text}
                  variant={btn.variant}
                  href={btn.href}
                />
              ))}
            </div>
          )}
        </div>

        
      </div>
    </section>
  );
};

export default HeroSection;
