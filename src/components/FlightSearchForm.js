import React, { useState, useRef, useEffect } from "react";
import "../styles/FlightSearchForm.css";
import {
  LocationIcon,
  CalendarIcon,
  UsersIcon,
  SearchIcon,
  SwapIcon,
  FlightIcon,
} from "./Icons";
import ExploreMore from "./ExploreMore";
import FeatureCards from "./FeatureCards";

const popularCities = [
  { code: "DEL", name: "Delhi", country: "India", airport: "Delhi Airport" },
  { code: "BOM", name: "Mumbai", country: "India", airport: "Mumbai Airport" },
  { code: "BLR", name: "Bengaluru", country: "India", airport: "Bengaluru International Airport" },
  { code: "CCU", name: "Kolkata", country: "India", airport: "Kolkata Airport" },
  { code: "HYD", name: "Hyderabad", country: "India", airport: "Hyderabad Airport" },
  { code: "MAA", name: "Chennai", country: "India", airport: "Chennai Airport" },
];

const FlightSearchForm = () => {
  const [tripType, setTripType] = useState("oneway");
  const [fromCity, setFromCity] = useState({ code: "DEL", name: "Delhi", airport: "Delhi Airport" });
  const [toCity, setToCity] = useState({ code: "BLR", name: "Bengaluru", airport: "Bengaluru International Airport" });
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [travelClass, setTravelClass] = useState("economy");
  const [specialFare, setSpecialFare] = useState("regular");
  const [zeroCancellation, setZeroCancellation] = useState(false);
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const fromInputRef = useRef(null);
  const toInputRef = useRef(null);

  useEffect(() => {
    setFromSuggestions(popularCities);
  }, []);

  useEffect(() => {
    setToSuggestions(popularCities);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (fromInputRef.current && !fromInputRef.current.contains(event.target)) {
        setShowFromSuggestions(false);
      }
      if (toInputRef.current && !toInputRef.current.contains(event.target)) {
        setShowToSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleFromCitySelect = (city) => {
    setFromCity(city);
    setShowFromSuggestions(false);
  };

  const handleToCitySelect = (city) => {
    setToCity(city);
    setShowToSuggestions(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2);
    const dayName = days[date.getDay()];
    return { formatted: `${day} ${month}'${year}`, dayName };
  };

  const today = new Date().toISOString().split("T")[0];
  const departDateFormatted = formatDate(departDate);
  const returnDateFormatted = formatDate(returnDate);

  const handleSearch = () => {
    if (!departDate) {
      alert("Please select a departure date");
      return;
    }
    console.log("Searching flights...", {
      fromCity,
      toCity,
      departDate,
      returnDate,
      passengers,
      travelClass,
      specialFare,
      zeroCancellation,
    });
  };

  return (
    <div className="hero-section">
      <div className="hero-background"></div>
      <div className="flight-search-hero">
        <div className="search-form-wrapper-hero">
          <div className="flight-type-banner">
            Book International and Domestic Flights
          </div>
          
          <div className="trip-type-selector-hero">
            <label className={`trip-option-hero ${tripType === "oneway" ? "active" : ""}`}>
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={tripType === "oneway"}
                onChange={(e) => setTripType(e.target.value)}
              />
              <span>One Way</span>
            </label>
            <label className={`trip-option-hero ${tripType === "round" ? "active" : ""}`}>
              <input
                type="radio"
                name="tripType"
                value="round"
                checked={tripType === "round"}
                onChange={(e) => setTripType(e.target.value)}
              />
              <span>Round Trip</span>
            </label>
            <label className={`trip-option-hero ${tripType === "multicity" ? "active" : ""}`}>
              <input
                type="radio"
                name="tripType"
                value="multicity"
                checked={tripType === "multicity"}
                onChange={(e) => setTripType(e.target.value)}
              />
              <span>Multi City</span>
            </label>
          </div>

          <div className="search-form-hero">
            <div className="form-row-hero">
              <div className="form-group-hero city-group-hero" ref={fromInputRef}>
                <label className="form-label-hero">From</label>
                <div
                  className="input-wrapper-hero city-input-hero"
                  onClick={() => setShowFromSuggestions(true)}
                >
                  <LocationIcon className="input-icon-hero" />
                  <div className="city-display-hero">
                    <div className="city-name-hero">{fromCity.name}</div>
                    <div className="city-details-hero">
                      {fromCity.code}, {fromCity.airport} {fromCity.country}
                    </div>
                  </div>
                </div>
                {showFromSuggestions && (
                  <div className="city-suggestions-hero">
                    {fromSuggestions.map((city, index) => (
                      <div
                        key={index}
                        className="suggestion-item-hero"
                        onClick={() => handleFromCitySelect(city)}
                      >
                        <LocationIcon className="suggestion-icon-hero" />
                        <div className="suggestion-details-hero">
                          <div className="suggestion-name-hero">
                            {city.name}, {city.country}
                          </div>
                          <div className="suggestion-code-hero">{city.code}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button className="swap-button-hero" onClick={handleSwapCities}>
                <SwapIcon className="swap-icon-hero" />
              </button>

              <div className="form-group-hero city-group-hero" ref={toInputRef}>
                <label className="form-label-hero">To</label>
                <div
                  className="input-wrapper-hero city-input-hero"
                  onClick={() => setShowToSuggestions(true)}
                >
                  <LocationIcon className="input-icon-hero" />
                  <div className="city-display-hero">
                    <div className="city-name-hero">{toCity.name}</div>
                    <div className="city-details-hero">
                      {toCity.code}, {toCity.airport} {toCity.country}
                    </div>
                  </div>
                </div>
                {showToSuggestions && (
                  <div className="city-suggestions-hero">
                    {toSuggestions.map((city, index) => (
                      <div
                        key={index}
                        className="suggestion-item-hero"
                        onClick={() => handleToCitySelect(city)}
                      >
                        <LocationIcon className="suggestion-icon-hero" />
                        <div className="suggestion-details-hero">
                          <div className="suggestion-name-hero">
                            {city.name}, {city.country}
                          </div>
                          <div className="suggestion-code-hero">{city.code}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group-hero date-group-hero">
                <label className="form-label-hero">Departure</label>
                <div className="input-wrapper-hero date-input-hero">
                  <CalendarIcon className="input-icon-hero" />
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    min={today}
                    className="date-input-hidden"
                  />
                  {departDate ? (
                    <div className="date-display-hero">
                      <div className="date-main-hero">{departDateFormatted.formatted}</div>
                      <div className="date-day-hero">{departDateFormatted.dayName}</div>
                    </div>
                  ) : (
                    <div className="date-placeholder-hero">Tap to add a date</div>
                  )}
                </div>
              </div>

              {tripType === "round" && (
                <div className="form-group-hero date-group-hero">
                  <label className="form-label-hero">Return</label>
                  <div className="input-wrapper-hero date-input-hero">
                    <CalendarIcon className="input-icon-hero" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      min={departDate || today}
                      className="date-input-hidden"
                    />
                    {returnDate ? (
                      <div className="date-display-hero">
                        <div className="date-main-hero">{returnDateFormatted.formatted}</div>
                        <div className="date-day-hero">{returnDateFormatted.dayName}</div>
                      </div>
                    ) : (
                      <div className="date-placeholder-hero">
                        Tap to add a return date for bigger discounts
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="form-group-hero passenger-group-hero">
                <label className="form-label-hero">Travellers & Class</label>
                <div
                  className="input-wrapper-hero passenger-input-hero"
                  onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
                >
                  <UsersIcon className="input-icon-hero" />
                  <div className="passenger-display-hero">
                    <div className="passenger-count-hero">
                      {passengers.adults + passengers.children + passengers.infants} Traveller
                      {passengers.adults + passengers.children + passengers.infants > 1 ? "s" : ""}
                    </div>
                    <div className="passenger-class-hero">
                      {travelClass === "economy" ? "Economy" : travelClass === "premium" ? "Premium Economy" : travelClass.charAt(0).toUpperCase() + travelClass.slice(1)}
                    </div>
                  </div>
                </div>
                {showPassengerDropdown && (
                  <div className="passenger-dropdown-hero">
                    <div className="passenger-row-hero">
                      <div>
                        <div className="passenger-label-hero">Adults</div>
                        <div className="passenger-sub-label-hero">12+ years</div>
                      </div>
                      <div className="passenger-controls-hero">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPassengers({ ...passengers, adults: Math.max(1, passengers.adults - 1) });
                          }}
                          className="passenger-btn-hero"
                        >
                          -
                        </button>
                        <span className="passenger-count-display-hero">{passengers.adults}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPassengers({ ...passengers, adults: passengers.adults + 1 });
                          }}
                          className="passenger-btn-hero"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="passenger-row-hero">
                      <div>
                        <div className="passenger-label-hero">Children</div>
                        <div className="passenger-sub-label-hero">2-12 years</div>
                      </div>
                      <div className="passenger-controls-hero">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPassengers({ ...passengers, children: Math.max(0, passengers.children - 1) });
                          }}
                          className="passenger-btn-hero"
                        >
                          -
                        </button>
                        <span className="passenger-count-display-hero">{passengers.children}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPassengers({ ...passengers, children: passengers.children + 1 });
                          }}
                          className="passenger-btn-hero"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="class-selector-hero">
                      <div className="class-label-hero">Class</div>
                      <div className="class-options-hero">
                        <label className={`class-option-hero ${travelClass === "economy" ? "active" : ""}`}>
                          <input
                            type="radio"
                            name="class"
                            value="economy"
                            checked={travelClass === "economy"}
                            onChange={(e) => setTravelClass(e.target.value)}
                          />
                          Economy
                        </label>
                        <label className={`class-option-hero ${travelClass === "premium" ? "active" : ""}`}>
                          <input
                            type="radio"
                            name="class"
                            value="premium"
                            checked={travelClass === "premium"}
                            onChange={(e) => setTravelClass(e.target.value)}
                          />
                          Premium Economy
                        </label>
                        <label className={`class-option-hero ${travelClass === "business" ? "active" : ""}`}>
                          <input
                            type="radio"
                            name="class"
                            value="business"
                            checked={travelClass === "business"}
                            onChange={(e) => setTravelClass(e.target.value)}
                          />
                          Business
                        </label>
                      </div>
                    </div>
                    <button
                      className="apply-btn-hero"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPassengerDropdown(false);
                      }}
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="special-fares-section">
              <div className="special-fares-label">SPECIAL FARES</div>
              <div className="special-fares-options">
                <label className={`fare-option ${specialFare === "regular" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="regular"
                    checked={specialFare === "regular"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">Regular</div>
                    <div className="fare-subtitle">Regular fares</div>
                  </div>
                </label>
                <label className={`fare-option ${specialFare === "work" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="work"
                    checked={specialFare === "work"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">
                      Travelling for work? <span className="new-badge">new</span>
                    </div>
                    <div className="fare-subtitle">Upto 10% Extra Savings !</div>
                  </div>
                </label>
                <label className={`fare-option ${specialFare === "student" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="student"
                    checked={specialFare === "student"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">Student</div>
                    <div className="fare-subtitle">Extra discounts/baggage</div>
                  </div>
                </label>
                <label className={`fare-option ${specialFare === "armed" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="armed"
                    checked={specialFare === "armed"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">Armed Forces</div>
                    <div className="fare-subtitle">Up to ₹ 600 off</div>
                  </div>
                </label>
                <label className={`fare-option ${specialFare === "senior" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="senior"
                    checked={specialFare === "senior"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">Senior Citizen</div>
                    <div className="fare-subtitle">Up to ₹ 600 off</div>
                  </div>
                </label>
                <label className={`fare-option ${specialFare === "doctor" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="specialFare"
                    value="doctor"
                    checked={specialFare === "doctor"}
                    onChange={(e) => setSpecialFare(e.target.value)}
                  />
                  <div className="fare-content">
                    <div className="fare-title">Doctor and Nurses</div>
                    <div className="fare-subtitle">Up to ₹ 600 off</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="zero-cancellation-section">
              <label className="zero-cancellation-option">
                <input
                  type="checkbox"
                  checked={zeroCancellation}
                  onChange={(e) => setZeroCancellation(e.target.checked)}
                />
                <span className="zero-cancellation-text">
                  Add Zero Cancellation
                </span>
                <span className="zero-cancellation-details">
                  Get 100% refund on cancellation <span className="view-details-link">View Details</span>
                </span>
              </label>
              <button className="flight-tracker-btn">
                <FlightIcon className="tracker-icon" />
                Flight Tracker <span className="new-badge-small">new</span>
              </button>
            </div>

            <button className="search-button-hero" onClick={handleSearch}>
              <SearchIcon className="search-icon-hero" />
              SEARCH
            </button>
          </div>

          <div className="z-coin-icon">
            <div className="z-coin-circle">Z</div>
          </div>
        </div>
      </div>
      <ExploreMore />
      <FeatureCards />
    </div>
  );
};

export default FlightSearchForm;
