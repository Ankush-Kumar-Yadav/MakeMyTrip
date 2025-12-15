import React from "react";
import "../styles/Where2Go.css";

const Where2Go = () => {
  // ONE image only (you can change this later)
  const COMMON_IMAGE =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

  const destinations = [
    { name: "Goa", description: "Beaches & Nightlife" },
    { name: "Manali", description: "Mountains & Adventure" },
    { name: "Kerala", description: "Backwaters & Nature" },
    { name: "Rajasthan", description: "Palaces & Heritage" },
    { name: "Shimla", description: "Hill Station" },
    { name: "Darjeeling", description: "Tea Gardens" },
  ];

  return (
    <div className="where2go-section">
      <div className="where2go-container">
        <div className="section-header">
          <h2 className="section-title">Where2Go</h2>
        </div>

        <div className="destinations-grid">
          {destinations.map((destination, index) => (
            <div key={index} className="destination-card">
              <div className="destination-image-wrapper">
                <img
                  src={COMMON_IMAGE}
                  alt={destination.name}
                  className="destination-image"
                />
                <div className="destination-overlay"></div>
              </div>

              <div className="destination-info">
                <h3 className="destination-name">{destination.name}</h3>
                <p className="destination-description">
                  {destination.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Where2Go;
