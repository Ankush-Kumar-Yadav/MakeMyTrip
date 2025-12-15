import React from "react";
import "../styles/FeatureCards.css";

const FeatureCards = () => {
  const features = [
    {
      id: "where2go",
      title: "Where2Go",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_where2go.png",
      description: "",
      shape: "oval",
    },
    {
      id: "how2go",
      title: "How2Go",
      subtitle: "new",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_howtogo.png",
      description: "Find routes to anywhere",
      shape: "rect",
    },
    {
      id: "icici",
      title: "MakeMyTrip ICICI Credit Card",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_travelcard.png",
      description: "Never-expiring rewards & big benefits",
      shape: "rect",
    },
    {
      id: "mice",
      title: "MICE",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_mice.png",
      description: "Offsites, Events & Meetings",
      shape: "rect",
    },
    {
      id: "giftcards",
      title: "Gift Cards",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_giftcards.png",
      description: "Perfect gift for travelers",
      shape: "rect",
    },
  ];

  return (
    <div className="feature-cards-section">
      <div className="feature-cards-container">
        <div className="feature-cards-grid">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`feature-card ${feature.shape === "oval" ? "oval" : "rect"}`}
            >
              <div className="feature-icon-wrapper">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="feature-icon"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
              <div className="feature-content">
                <div className="feature-header">
                  <h3 className="feature-title">{feature.title}</h3>
                  {feature.subtitle && (
                    <span className="feature-new-badge">{feature.subtitle}</span>
                  )}
                </div>
                {feature.description && (
                  <p className="feature-description">{feature.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureCards;

