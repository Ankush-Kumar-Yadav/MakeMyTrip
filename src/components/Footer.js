import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  const footerSections = [
    {
      title: "MAKEMYTRIP",
      links: [
        "About Us,",
        "Investor Relations,",
        "Careers,",
        "Sustainability,",
        "MMT Foundation,",
        "Legal Notices,",
        "CSR Policy & Committee,",
        "myBiz for Corporate Travel,",
        "myPartner - Travel Agent Portal,",
        "List your hotel,",
        "Partners- Redbus,",
        "Partners- Goibibo,",
        "Advertise with Us,",
        "Holiday-Franchise,",
        "Partners- BookMyForex,",
        "RedBus Ferry Malaysia,",
        "RedBus Ferry Singapore,",
        "redBus Vietnam,",
        "redBus Cambodia,",
        "redBus Columbia,",
        "redBus Peru,",
        "redBus Indonesia,",
        "Things to Do in Malaysia,",
        "Things to Do in Singapore",
      ],
    },
    {
      title: "QUICK LINKS",
      links: [
        "Delhi Chennai Flights,",
        "Delhi Mumbai Flights,",
        "Delhi Goa Flights,",
        "Chennai Mumbai flights,",
        "Mumbai Hyderabad flights,",
        "Kolkata to Rupsi Flights,",
        "Rupsi to Guwahati Flights,",
        "Pasighat to Guwahati Flights,",
        "Delhi to Khajuraho Flights,",
        "Cochin to Agatti Island Flights,",
        "Hotels in Delhi,",
        "Hotels in Mumbai,",
        "Hotels In Goa,",
        "Hotels In Jaipur,",
        "Hotels In Ooty,",
        "Hotels In Udaipur,",
        "Hotels in Puri,",
        "Hotels In North Goa,",
        "Hotels In Rishikesh,",
        "Honeymoon Packages,",
        "Kerala Packages,",
        "Kashmir Packages,",
        "Ladakh Packages,",
        "Goa Packages,",
        "Thailand Packages,",
        "Sri Lanka Visa,",
        "Thailand Visa,",
        "Explore Goa,",
        "Explore Manali,",
        "Explore Shimla,",
        "Explore Jaipur,",
        "Explore Srinagar.",
      ],
    },
    {
      title: "ABOUT THE SITE",
      links: [
        "Customer Support,",
        "Payment Security,",
        "Privacy Policy,",
        "Cookie Policy,",
        "User Agreement,",
        "Terms of Service,",
        "Franchise Offices,",
        "Make A Payment,",
        "Work From Home,",
        "Escalation Channel,",
        "Report Security Issues.",
      ],
    },
    {
      title: "IMPORTANT LINKS",
      links: [
        "Cheap Flights,",
        "Flight Status,",
        "Kumbh Mela,",
        "Domestic Airlines,",
        "International Airlines,",
        "Indigo,",
        "Spicejet,",
        "Air Asia,",
        "Air India,",
        "Indian Railways,",
        "Trip Ideas,",
        "Beaches,",
        "Honeymoon Destinations,",
        "Romantic Destinations,",
        "Popular Destinations,",
        "Resorts In Udaipur,",
        "Resorts In Munnar,",
        "Villas In Lonavala,",
        "Hotels in Thailand,",
        "Villas In Goa,",
        "Domestic Flight Offers,",
        "International Flight Offers,",
        "UAE Flight Offers,",
        "USA,",
        "UAE,",
        "Saudi Arabia,",
        "UK,",
        "Oman.",
      ],
    },
    {
      title: "CORPORATE TRAVEL",
      links: [
        "Business Travel,",
        "Corporate Travel,",
        "Corporate Travel Management,",
        "Corporate Travel Solution,",
        "Corporate Hotel Booking,",
        "Corporate Flight Booking,",
        "Expense Management,",
        "Corporate Expense Management,",
        "GST on Hotel Rooms,",
        "GST on Flight Tickets,",
        "Business Travel for SME,",
        "GST Invoice for International flights,",
        { text: "GST Invoice for Bus,", highlight: true },
        "GST on Train Tickets,",
        "T&E (Travel & Expense),",
        "myBiz - Best Business Travel Platform,",
        "GST Invoice for Corporate Travel.",
      ],
    },
    {
      title: "PRODUCT OFFERING",
      links: [
        "Flights,",
        "International Flights,",
        "Charter Flights,",
        "Hotels,",
        "International Hotels,",
        "Apply Visa Online,",
        "Homestays and Villas,",
        "Activities,",
        "Holidays In India,",
        "International Holidays,",
        "Book Hotels From UAE,",
        "Book Online Cabs,",
        "Book Bus Tickets,",
        "Book Train Tickets,",
        "Cheap Tickets to India,",
        "Book Flights From US,",
        "Book Flights From UAE,",
        "Trip Planner,",
        "Forex Card,",
        "Buy Foreign Currency,",
        "Travel Insurance,",
        "Travel Insurance Thailand,",
        "Travel Insurance For UAE,",
        "Travel Insurance For Indonesia,",
        "Travel Insurance For Vietnam,",
        "Travel Insurance For Europe,",
        "Travel Insurance For USA,",
        "Travel Insurance for Singapore,",
        "Travel Insurance for Malaysia,",
        "Travel Insurance for Sri Lanka,",
        "Travel Insurance for United Kingdom,",
        "Travel Insurance for Canada,",
        "Gift Cards,",
        "Gift,",
        "Wedding Gift,",
        "Anniversary Gift,",
        "Birthday Gift,",
        "Diwali Gift,",
        "Valentines Gift,",
        "Farewell Gift,",
        "Christmas Gift,",
        "New Year Gift,",
        "Trip Ideas,",
        "Travel Blog,",
        "PNR Status,",
        "MakeMyTrip Advertising Solutions,",
        "One Way Cab,",
        "Travel Credit Card.",
      ],
    },
    {
      title: "TOP HOTELS IN INDIA",
      links: [
        "Fairmont Jaipur,",
        "St Regis Goa,",
        "Six Senses Fort Barwara,",
        "W Goa,",
        "Grand Hyatt Goa,",
        "Shangri-La Bangalore,",
        "The St Regis Mumbai,",
        "Taj Rishikesh,",
        "Grand Hyatt Mumbai,",
        "Le Meridien Delhi,",
        "Rambagh Palace Jaipur,",
        "Leela Palace Chennai.",
      ],
    },
  ];

  return (
    <div className="footer-section">
      <div className="footer-container">
        <div className="footer-grid">
          {footerSections.map((section, index) => (
            <div key={index} className="footer-column">
              <h3 className="footer-title">{section.title}</h3>
              <ul className="footer-links">
                {section.links.map((link, linkIndex) => {
                  const linkText = typeof link === "object" ? link.text : link;
                  const isHighlighted =
                    typeof link === "object" ? link.highlight : false;
                  return (
                    <li key={linkIndex}>
                      <a
                        href="/"
                        className={`footer-link ${
                          isHighlighted ? "highlighted" : ""
                        }`}
                        onClick={(e) => e.preventDefault()}
                      >
                        {linkText}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
