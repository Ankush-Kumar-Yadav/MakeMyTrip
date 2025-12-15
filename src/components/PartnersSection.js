import React from "react";
import "../styles/PartnersSection.css";

const PartnersSection = () => {
  const airlines = [
    {
      name: "AirAsia",
      image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200",
    },
    {
      name: "Etihad Airways",
      image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=1200",
    },
    {
      name: "Malaysia Airlines",
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200",
    },
  ];

  const hotels = [
    {
      name: "Wyndham Hotels & Resorts",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
      badge: "10P",
    },
    {
      name: "Sterling Hotels & Resorts",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200",
      badge: "10P",
    },
    {
      name: "Hyatt Hotels",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200",
      badge: "10P",
    },
    {
      name: "Majestic Hotels",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200",
      badge: "❤️",
    },
  ];

  return (
    <div className="partners-section">
      <div className="partners-container">

        {/* Airline Partners */}
        <h2 className="partners-title">
          Experience Flying with our Airline Partners
        </h2>

        <div className="airline-cards-grid">
          {airlines.map((airline, index) => (
            <div key={index} className="partner-card">
              <img
                src={airline.image}
                alt={airline.name}
                className="partner-bg-image"
              />
              <div className="partner-overlay">
                <h3>{airline.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Hotel Partners */}
        <h2 className="partners-title hotel-title">
          Flagship Hotel Stores on MakeMyTrip
        </h2>

        <div className="hotel-cards-grid">
          {hotels.map((hotel, index) => (
            <div key={index} className="partner-card">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="partner-bg-image"
              />
              <div className="partner-overlay">
                <h3>{hotel.name}</h3>
                <span className="hotel-badge">{hotel.badge}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PartnersSection;
