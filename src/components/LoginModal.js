import React, { useState } from "react";
import "../styles/LoginModal.css";
import { CloseIcon } from "./Icons";

const LoginModal = ({ onClose }) => {
  const [accountType, setAccountType] = useState("personal");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobileNumber, setMobileNumber] = useState("");

  const handleContinue = () => {
    if (mobileNumber.length === 10) {
      // Handle login logic here
      console.log("Continuing with:", {
        accountType,
        countryCode,
        mobileNumber,
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <CloseIcon className="close-icon-svg" />
        </button>

        <div className="account-type-selector">
          <button
            className={`account-type-btn ${
              accountType === "personal" ? "active" : ""
            }`}
            onClick={() => setAccountType("personal")}
          >
            PERSONAL ACCOUNT
          </button>
          <button
            className={`account-type-btn ${
              accountType === "business" ? "active" : ""
            }`}
            onClick={() => setAccountType("business")}
          >
            MYBIZ ACCOUNT
          </button>
        </div>

        <div className="login-form">
          <label className="form-label">Mobile Number</label>
          <div className="mobile-input-wrapper">
            <select
              className="country-code-select"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              <option value="+61">+61</option>
            </select>
            <input
              type="tel"
              className="mobile-input"
              placeholder="Enter Mobile Number"
              value={mobileNumber}
              onChange={(e) =>
                setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              maxLength="10"
            />
          </div>

          <button
            className={`continue-button ${
              mobileNumber.length === 10 ? "enabled" : ""
            }`}
            onClick={handleContinue}
            disabled={mobileNumber.length !== 10}
          >
            CONTINUE
          </button>

          <div className="divider">
            <span>Or Login/Signup With</span>
          </div>

          <div className="social-login">
            <button className="social-btn google-btn">
              <span>G</span>
              <span>Google</span>
            </button>
            <button className="social-btn facebook-btn">
              <span>f</span>
              <span>Facebook</span>
            </button>
          </div>

          <div className="legal-disclaimer">
            By proceeding, you agree to MakeMyTrip's{" "}
            <a href="#privacy">Privacy Policy</a>,{" "}
            <a href="#user-agreement">User Agreement</a> and{" "}
            <a href="#terms">T&Cs</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
