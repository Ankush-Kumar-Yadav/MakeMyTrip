import React from "react";
import "../styles/MainBookingTabs.css";
import {
  FlightIcon,
  HotelIcon,
  HomeIcon,
  HolidayIcon,
  TrainIcon,
  BusIcon,
  CabIcon,
  ForexIcon,
  ToursIcon,
  VisaIcon,
  CruiseIcon,
  InsuranceIcon,
} from "./Icons";

const MainBookingTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "flights", label: "Flights", Icon: FlightIcon, badge: null },
    { id: "hotels", label: "Hotels", Icon: HotelIcon, badge: null },
    { id: "homestays", label: "Homestays & Villas", Icon: HomeIcon, badge: null },
    { id: "holidays", label: "Holiday Packages", Icon: HolidayIcon, badge: null },
    { id: "trains", label: "Trains", Icon: TrainIcon, badge: null },
    { id: "buses", label: "Buses", Icon: BusIcon, badge: null },
    { id: "cabs", label: "Cabs", Icon: CabIcon, badge: null },
    { id: "tours", label: "Tours & Attractions", Icon: ToursIcon, badge: "new" },
    { id: "visa", label: "Visa", Icon: VisaIcon, badge: null },
    { id: "cruise", label: "Cruise", Icon: CruiseIcon, badge: "new" },
    { id: "forex", label: "Forex Card & Currency", Icon: ForexIcon, badge: null },
    { id: "insurance", label: "Travel Insurance", Icon: InsuranceIcon, badge: null },
  ];

  return (
    <div className="main-booking-tabs">
      <div className="tabs-container">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">
              <tab.Icon className="icon-svg" />
            </span>
            <div className="tab-label-wrapper">
              <span className="tab-label">{tab.label}</span>
              {tab.badge && <span className="new-badge-tab">{tab.badge}</span>}
            </div>
            {activeTab === tab.id && <div className="tab-indicator"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainBookingTabs;

