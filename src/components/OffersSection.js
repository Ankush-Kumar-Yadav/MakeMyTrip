import React, { useState } from "react";
import "../styles/OffersSection.css";

const COMMON_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";
;

const OffersSection = () => {
  const [activeOfferTab, setActiveOfferTab] = useState("all");

  const offerTabs = [
    "All Offers",
    "Bank Offers",
    "Flights",
    "Hotels",
    "Holidays",
    "Trains",
    "Cabs",
    "Bus",
    "Forex",
  ];

  const offers = [
    {
      category: "INTL FLIGHTS",
      title: "LIVE NOW: Sale Offer",
      details: "Special prices available",
      terms: "T&C'S APPLY",
      buttonText: "BOOK NOW",
    },
    {
      category: "ACTIVITIES",
      title: "Exclusive Deals",
      details: "Save more on your trip",
      terms: "T&C'S APPLY",
      buttonText: "EXPLORE NOW",
    },
    {
      category: "HOTELS",
      title: "Hotel Discounts",
      details: "Best prices guaranteed",
      terms: "T&C'S APPLY",
      buttonText: "VIEW DEALS",
    },
  ];

  return (
    <div className="offers-section">
      <div className="offers-container">
        <div className="offers-header">
          <h2 className="offers-title">Offers</h2>

          <div className="offers-tabs">
            {offerTabs.map((tab) => (
              <button
                key={tab}
                className={`offer-tab ${
                  activeOfferTab === tab.toLowerCase().replace(" ", "-")
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveOfferTab(tab.toLowerCase().replace(" ", "-"))
                }
              >
                {tab}
              </button>
            ))}

            <button className="offer-tab more-tab">
              MORE <span className="more-arrow">▼</span>
            </button>
          </div>

          <div className="offers-header-right">
            <button className="view-all-btn">
              VIEW ALL <span className="view-all-arrow">→</span>
            </button>
          </div>
        </div>

        <div className="offers-grid-wrapper">
          <div className="offers-grid">
            {offers.map((offer, index) => (
              <div key={index} className="offer-card">
                <div className="offer-image-wrapper">
                  <img
                    src={COMMON_IMAGE}
                    alt={offer.title}
                    className="offer-image"
                  />

                  <div className="offer-brand-logo">
                    <img
                      src={COMMON_IMAGE}
                      alt="Brand"
                      className="brand-logo-img"
                    />
                  </div>
                </div>

                <div className="offer-content">
                  <div className="offer-category">{offer.category}</div>
                  <div className="offer-title-main">{offer.title}</div>
                  <div className="offer-details">{offer.details}</div>
                  <div className="offer-terms">{offer.terms}</div>
                  <button className="offer-button">
                    {offer.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersSection;
