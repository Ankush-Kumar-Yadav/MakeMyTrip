import React, { useRef } from "react";
import "../styles/HandpickedCollections.css";

const HandpickedCollections = () => {
  const scrollContainerRef = useRef(null);

  const collections = [
    {
      badge: "TOP 9",
      title: "Stays in & Around Bangalore for a Weekend Getaway",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Beach Destinations",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Weekend Getaways",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Hill Stations",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Adventure Destinations",
      image: "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Heritage",
      image: "https://images.unsplash.com/photo-1526481280690-1f9b1fc6c5a4?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Romantic Destinations",
      image: "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=80",
    },
    {
      badge: "TOP 11",
      title: "Family Friendly",
      image: "https://images.unsplash.com/photo-1603046891926-6f8c9e36ed1b?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="handpicked-collections-section">
      <div className="collections-container">
        <div className="collections-header">
          <h2 className="collections-title">Handpicked Collections for You</h2>
          <div className="collections-navigation">
            <button
              className="collection-nav-btn prev-btn"
              onClick={scrollLeft}
              aria-label="Scroll left"
            >
              ‹
            </button>
            <button
              className="collection-nav-btn next-btn"
              onClick={scrollRight}
              aria-label="Scroll right"
            >
              ›
            </button>
          </div>
        </div>
        <div className="collections-scroll-wrapper">
          <div className="collections-grid" ref={scrollContainerRef}>
            {collections.map((collection, index) => (
              <div key={index} className="collection-card">
                <div
                  className="collection-card-bg"
                  style={{ backgroundImage: `url(${collection.image})` }}
                >
                  <div className="collection-pattern-overlay"></div>
                  <div className="collection-content-overlay">
                    <div className="collection-badge">{collection.badge}</div>
                    <div className="collection-title-text">
                      {collection.title}
                    </div>
                    <div className="collection-info-icon">i</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandpickedCollections;
