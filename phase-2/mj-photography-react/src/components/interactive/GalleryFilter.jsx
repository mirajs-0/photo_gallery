import { useState, useEffect } from 'react';
import ImageCard from '../common/ImageCard';
import '../../styles/GalleryFilter.css';

const GalleryFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [filteredImages, setFilteredImages] = useState([]);
  const [categories, setCategories] = useState([
    { id: 1, name: 'Landscape', slug: 'landscape' },
    { id: 2, name: 'Nature', slug: 'nature' },
    { id: 3, name: 'Portrait', slug: 'portrait' },
    { id: 4, name: 'Events', slug: 'events' }
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Mock images data
  const allImages = [
    { image_id: 1, title: 'Mountain View', url: '/landscape1.jpg', category: 'Landscape', likes_count: 42 },
    { image_id: 2, title: 'Forest Path', url: '/landscape2.jpg', category: 'Landscape', likes_count: 38 },
    { image_id: 3, title: 'Sunset', url: '/landscape3.jpg', category: 'Landscape', likes_count: 55 },
    { image_id: 4, title: 'Butterfly', url: '/nature1.jpg', category: 'Nature', likes_count: 61 },
    { image_id: 5, title: 'Forest', url: '/nature2.jpg', category: 'Nature', likes_count: 44 },
    { image_id: 6, title: 'Wildlife', url: '/nature3.jpg', category: 'Nature', likes_count: 37 },
    { image_id: 7, title: 'Portrait 1', url: '/portrait1.jpg', category: 'Portrait', likes_count: 52 },
    { image_id: 8, title: 'Portrait 2', url: '/portrait2.jpg', category: 'Portrait', likes_count: 48 },
    { image_id: 9, title: 'Portrait 3', url: '/portrait3.jpg', category: 'Portrait', likes_count: 39 },
    { image_id: 10, title: 'Wedding', url: '/event1.jpg', category: 'Events', likes_count: 67 },
    { image_id: 11, title: 'Party', url: '/event2.jpg', category: 'Events', likes_count: 45 }
  ];

  useEffect(() => {
    const fetchImages = async () => {
      setIsLoading(true);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300));

        let filtered = allImages;

        if (selectedCategory !== 'all') {
          filtered = filtered.filter(
            (img) => img.category.toLowerCase() === selectedCategory.toLowerCase()
          );
        }

        // Sort
        if (sortBy === 'newest') {
          // Keep order as newest
        } else if (sortBy === 'popular') {
          filtered = [...filtered].sort((a, b) => b.likes_count - a.likes_count);
        } else if (sortBy === 'title') {
          filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
        }

        setFilteredImages(filtered);
        setTotalCount(filtered.length);
      } catch (error) {
        console.error('Failed to load images:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, [selectedCategory, sortBy]);

  return (
    <div className="gallery-filter">
      {/* Category Filter Buttons */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Photos ({allImages.length})
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-btn ${selectedCategory === cat.slug ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.slug)}
          >
            {cat.name} ({allImages.filter((img) => img.category.toLowerCase() === cat.slug).length})
          </button>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="sort-container">
        <label htmlFor="sort">Sort by: </label>
        <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="popular">Most Popular</option>
          <option value="title">Title (A-Z)</option>
        </select>
      </div>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="loading-spinner">Loading...</div>
      ) : filteredImages.length > 0 ? (
        <div className="gallery-grid">
          {filteredImages.map((image) => (
            <ImageCard
              key={image.image_id}
              image={image}
              title={image.title}
              category={image.category}
              showLikeButton={true}
              variant="grid"
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No images found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default GalleryFilter;
