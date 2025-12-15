# MakeMyTrip Clone - Frontend

A React.js frontend clone of MakeMyTrip.com with matching UI and animations.

## Features

- ✈️ **Flight Search** - Complete flight booking form with date pickers, passenger selection, and class options
- 🏨 **Multiple Booking Tabs** - Flights, Hotels, Homestays, Holidays, Trains, Buses, Cabs, and Forex
- 🔐 **Login Modal** - Personal and Business account options with social login
- 🎁 **Offers Section** - Dynamic offers display with tabs
- 🎨 **Modern UI** - Matching MakeMyTrip's design with smooth animations
- 📱 **Responsive Design** - Works on all device sizes

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
MakeMyTrip/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── MainBookingTabs.js
│   │   ├── FlightSearchForm.js
│   │   ├── LoginModal.js
│   │   └── OffersSection.js
│   ├── styles/
│   │   ├── Header.css
│   │   ├── MainBookingTabs.css
│   │   ├── FlightSearchForm.css
│   │   ├── LoginModal.css
│   │   └── OffersSection.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Technologies Used

- React 18.2.0
- CSS3 (with animations and transitions)
- JavaScript (ES6+)

## Features Implemented

### Header
- MakeMyTrip logo with gradient text
- Navigation links (List Property, myBiz, My Trips)
- Login dropdown with hover effects
- Currency and language selector

### Main Booking Tabs
- Tab navigation with active state indicators
- Smooth transitions and hover effects
- Icons for each booking type

### Flight Search Form
- Round trip, One way, and Multi-city options
- City/Airport input fields with swap functionality
- Date pickers for departure and return
- Passenger and class selector with dropdown
- Student fare, Senior citizen, and Armed forces options
- Search button with gradient background

### Login Modal
- Personal and Business account tabs
- Mobile number input with country code selector
- Social login options (Google, Facebook)
- Legal disclaimer links
- Smooth modal animations

### Offers Section
- Tabbed navigation for different offer categories
- Offer cards with hover effects
- Responsive grid layout

## Animations

- Fade in/out effects
- Slide up/down transitions
- Hover transformations
- Smooth color transitions
- Modal backdrop blur effects

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

This is a frontend-only implementation. All search functionality and form submissions are currently for UI demonstration purposes only.


