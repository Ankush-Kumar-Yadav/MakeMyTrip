import React from "react";
import "../styles/AppDownload.css";

const AppDownload = () => {
  return (
    <div className="app-download-section">
      <div className="app-download-container">
        <div className="app-content">
          <div className="app-text">
            <h2 className="app-title">Download MakeMyTrip App</h2>
            <p className="app-description">
              Get the best travel deals and book on the go
            </p>
            <div className="app-badges">
              <a
                href="#app-store"
                className="app-badge"
                aria-label="Download on App Store"
              >
                <div className="badge-content">
                  <span className="badge-icon">📱</span>
                  <div className="badge-text">
                    <div className="badge-label">Download on the</div>
                    <div className="badge-name">App Store</div>
                  </div>
                </div>
              </a>
              <a
                href="#play-store"
                className="app-badge"
                aria-label="Get it on Google Play"
              >
                <div className="badge-content">
                  <span className="badge-icon">🤖</span>
                  <div className="badge-text">
                    <div className="badge-label">Get it on</div>
                    <div className="badge-name">Google Play</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="app-image">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="screen-content">
                  <div className="app-logo">MMT</div>
                  <div className="app-features">
                    <div className="feature-item">✈️ Flights</div>
                    <div className="feature-item">🏨 Hotels</div>
                    <div className="feature-item">🚂 Trains</div>
                    <div className="feature-item">🚌 Buses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDownload;


