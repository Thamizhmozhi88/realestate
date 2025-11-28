import React from "react";
import '../App.css'
// import "./PropertyDetails.css";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaWifi,
  FaCar,
  FaTree,
  FaSwimmingPool,
  FaTshirt
} from "react-icons/fa";

function PropertyDetails() {
  return (
    <div className="property-page">

      {/* Images Section */}
      <div className="images-section">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="Main House"
          className="main-img"
        />

        <div className="small-images">
          <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c" alt="img1" />
          <img src="https://images.unsplash.com/photo-1523217582562-09d0def993a6" alt="img2" />
          <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914" alt="img3" />
        </div>
      </div>

      {/* Details Section */}
      <div className="details">
        <h2 className="title">Luxury villa</h2>
        <p className="location">Velachery</p>

        {/* Price + Stats */}
        <div className="price-info">
          <span className="price">$120k</span>
          <span><FaBed /> 8 Bed</span>
          <span><FaBath /> 2 Bath</span>
          <span><FaRulerCombined /> 1800 Sqft</span>
        </div>

        {/* Amenities */}
        <div className="amenities">
          <span><FaTree /> Garden</span>
          <span><FaCar /> Garage</span>
          <span><FaWifi /> Internet</span>
          <span><FaSwimmingPool /> Pool</span>
          <span><FaTshirt /> Laundry</span>
        </div>

        {/* About */}
        <h3 className="about-title">About Property</h3>
        <p className="about-text">
          A property agreement is a vital legal document that defines the ownership and 
          transfer of real estate between parties. It ensures secure, fair transactions 
          for both buyer and seller...
        </p>
      </div>

      {/* Schedule Viewing Form */}
      <div className="form-section">
        <h3>Schedule a Viewing</h3>
        <form>
          <input type="text" placeholder="Enter full name" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Phone" />
          <button type="submit">Submit</button>
        </form>
      </div>

    </div>
  );
}

export default PropertyDetails;
