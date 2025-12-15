import React, { useState, useEffect, useRef } from "react";
import "../styles/HotelSearchForm.css";
import { LocationIcon, CalendarIcon, UsersIcon, SearchIcon } from "./Icons";

const HotelSearchForm = () => {
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState({ adults: 2, children: 0 });
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  const guestDropdownRef = useRef(null);

  const today = new Date().toISOString().split("T")[0];

  // Close guest dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        guestDropdownRef.current &&
        !guestDropdownRef.current.contains(event.target)
      ) {
        setShowGuestDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (!city || !checkIn || !checkOut) {
      alert("Please fill in all required fields");
      return;
    }
    console.log("Searching hotels...", { city, checkIn, checkOut, rooms, guests });
    alert(`Searching hotels in ${city} from ${checkIn} to ${checkOut}`);
  };

  return (
    <div className="hotel-search-container">
      <div className="search-form-wrapper">
        <div className="search-form">
          {/* CITY INPUT */}
          <div className="form-group">
            <label>City, Hotel or Area</label>
            <div className="input-wrapper">
              <LocationIcon className="icon-svg" />
              <input
                type="text"
                placeholder="Enter city, hotel or area"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          {/* CHECK-IN */}
          <div className="form-group">
            <label>Check-in</label>
            <div className="input-wrapper">
              <CalendarIcon className="icon-svg" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={today}
              />
            </div>
          </div>

          {/* CHECK-OUT */}
          <div className="form-group">
            <label>Check-out</label>
            <div className="input-wrapper">
              <CalendarIcon className="icon-svg" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => {
                  if (checkIn && e.target.value <= checkIn) {
                    alert("Check-out must be after check-in");
                    return;
                  }
                  setCheckOut(e.target.value);
                }}
                min={checkIn || today}
              />
            </div>
          </div>

          {/* ROOMS & GUESTS */}
          <div className="form-group guest-group" ref={guestDropdownRef}>
            <label>Rooms & Guests</label>
            <div
              className="input-wrapper guest-input"
              onClick={() => setShowGuestDropdown(!showGuestDropdown)}
            >
              <UsersIcon className="icon-svg" />
              <span>
                {rooms} Room{rooms > 1 ? "s" : ""}, {guests.adults + guests.children} Guest
                {guests.adults + guests.children > 1 ? "s" : ""}
              </span>
              <span className="dropdown-arrow">▼</span>
            </div>

            {showGuestDropdown && (
              <div className="guest-dropdown">
                {/* Rooms */}
                <div className="guest-row">
                  <div className="guest-label">Rooms</div>
                  <div className="guest-controls">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setRooms(Math.max(1, rooms - 1));
                      }}
                    >
                      -
                    </button>
                    <span>{rooms}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setRooms(rooms + 1);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Adults */}
                <div className="guest-row">
                  <div>
                    <div className="guest-label">Adults</div>
                    <div className="guest-sub-label">12+ years</div>
                  </div>
                  <div className="guest-controls">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setGuests({ ...guests, adults: Math.max(1, guests.adults - 1) });
                      }}
                    >
                      -
                    </button>
                    <span>{guests.adults}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setGuests({ ...guests, adults: guests.adults + 1 });
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="guest-row">
                  <div>
                    <div className="guest-label">Children</div>
                    <div className="guest-sub-label">0-12 years</div>
                  </div>
                  <div className="guest-controls">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setGuests({ ...guests, children: Math.max(0, guests.children - 1) });
                      }}
                    >
                      -
                    </button>
                    <span>{guests.children}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setGuests({ ...guests, children: guests.children + 1 });
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="apply-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowGuestDropdown(false);
                  }}
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* SEARCH BUTTON */}
          <button className="search-button" onClick={handleSearch}>
            <SearchIcon className="icon-svg" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelSearchForm;
