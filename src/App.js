import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import MainBookingTabs from "./components/MainBookingTabs";
import FlightSearchForm from "./components/FlightSearchForm";
import HotelSearchForm from "./components/HotelSearchForm";
import OffersSection from "./components/OffersSection";
import LoginModal from "./components/LoginModal";
import Where2Go from "./components/Where2Go";
import How2Go from "./components/How2Go";
import PartnersSection from "./components/PartnersSection";
import HandpickedCollections from "./components/HandpickedCollections";
import Footer from "./components/Footer";

function App() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <div className="App">
      <Header onLoginClick={() => setShowLoginModal(true)} />
      <div className="main-content">
        <MainBookingTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === "flights" && <FlightSearchForm />}
        {activeTab === "hotels" && <HotelSearchForm />}
        {activeTab === "homestays" && (
          <div className="hotel-search-placeholder">
            Homestays Search Coming Soon
          </div>
        )}
        {activeTab === "holidays" && (
          <div className="hotel-search-placeholder">
            Holiday Packages Coming Soon
          </div>
        )}
        {activeTab === "trains" && (
          <div className="hotel-search-placeholder">
            Train Booking Coming Soon
          </div>
        )}
        {activeTab === "tours" && (
          <div className="hotel-search-placeholder">
            Tours & Attractions Coming Soon
          </div>
        )}
        {activeTab === "visa" && (
          <div className="hotel-search-placeholder">
            Visa Services Coming Soon
          </div>
        )}
        {activeTab === "cruise" && (
          <div className="hotel-search-placeholder">
            Cruise Booking Coming Soon
          </div>
        )}
        {activeTab === "insurance" && (
          <div className="hotel-search-placeholder">
            Travel Insurance Coming Soon
          </div>
        )}
      </div>
      <How2Go />
      <Where2Go />
      <OffersSection />
      <PartnersSection />
      <HandpickedCollections />
      <Footer />
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}

export default App;
