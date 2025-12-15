import React from "react";
import "../styles/How2Go.css";

const How2Go = () => {
  const options = [
    {
      id: "how2go",
      title: "How2Go",
      subtitle: "new",
      description: "Find routes to anywhere",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_howtogo.png",
      link: "#flights",
    },
    {
      id: "icici",
      title: "MakeMyTrip ICICI Credit Card",
      description: "Never-expiring rewards & big benefits",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_travelcard.png",
      link: "#icici",
    },
    {
      id: "giftcards",
      title: "Gift Cards",
      description: "Perfect gift for travelers",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_giftcards.png",
      link: "#giftcards",
    },
    {
      id: "mice",
      title: "MICE",
      description: "Offsites, Events & Meetings",
      icon: "https://promos.makemytrip.com/appfest/1x/ic_home_tertiary_mice.png",
      link: "#mice",
    },
  ];

  return (
    <div className="how2go-section">
      <div className="how2go-container">
        <div className="options-grid">
          {options.map((option, index) => (
            <a key={index} href={option.link} className="option-card">
              <div className="option-image-wrapper">
                <img
                  src={option.icon}
                  alt={option.title}
                  className="option-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
              <div className="option-content">
                <div className="option-header">
                  <h3 className="option-title">{option.title}</h3>
                  {option.subtitle && (
                    <span className="new-badge-option">{option.subtitle}</span>
                  )}
                </div>
                <p className="option-description">{option.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default How2Go;
