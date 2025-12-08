import { useState } from 'react';
import '../../styles/ImageCard.css';

const ImageCard = ({
  image,
  title,
  category,
  onClick,
  onLike,
  showLikeButton = false,
  variant = 'grid'
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike?.(image?.id || image?.image_id);
  };

  return (
    <div
      className={`image-card ${variant}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClick?.();
      }}
    >
      <div className="image-wrapper">
        {isLoading && <div className="skeleton-loader" />}
        <img
          src={image?.url || image?.image_url || image?.thumbnail}
          alt={title}
          onLoad={() => setIsLoading(false)}
        />

        <div className="overlay">
          <div className="card-content">
            <h3>{title}</h3>
            <p className="category-badge">{category}</p>
            {showLikeButton && (
              <button className={`like-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
                ♥ {image?.likes_count || 0}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
