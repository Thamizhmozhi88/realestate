import React from "react";
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt } from "react-icons/fa";
import house1 from '../assets/home7.jpg';
import house2 from '../assets/home8.jpg';

import house3 from '../assets/home14.jpg';

import house4 from '../assets/home15.jpg';


function Properties() {
  const properties = [
  {
    id: 1,
    title: "Modern Villa",
    location: "Velachery",
    beds: 5,
    baths: 4,
    area: "4600 sqft",
    price: "$6,400,000",
    image: house1,
  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "Velachery",
    beds: 4,
    baths: 3,
    area: "4000 sqft",
    price: "$2,800,000",
      image: house2,
},
  {
    id: 3,
    title: "Classic Villa",
    location: "Coimbatore",
    beds: 6,
    baths: 5,
    area: "5200 sqft",
    price: "$7,200,000",
      image: house3,
    },
  {
    id: 4,
    title: "Elegant Villa",
    location: "coimbatore",
    beds: 5,
    baths: 4,
    area: "4800 sqft",
    price: "$5,900,000",
       image: house4,
  },
]
  return (
    <div style={{ backgroundColor: "#f7f7f7", padding: "40px" }}>
      <h2 style={{ fontSize: "32px", textAlign: "center", marginBottom: "30px" }}>
        Properties You'll Love
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {properties.map((property) => (
          <div
            key={property.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <img
              src={property.image}
              alt={property.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>{property.title}</h3>
              <p style={{ margin: "4px 0", color: "#777", display: "flex", alignItems: "center" }}>
                <FaMapMarkerAlt style={{ marginRight: "6px", color: "#4363bcff" }} />
                {property.location}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "10px",
                  fontSize: "14px",
                  color: "#555",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <FaBed style={{ marginRight: "6px", color: "#9a9693ff" }} /> {property.beds}
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <FaBath style={{ marginRight: "6px", color: "#a3a19fff" }} /> {property.baths}
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <FaRulerCombined style={{ marginRight: "6px", color: "#837b76ff" }} /> {property.area}
                </div>
              </div>

              {/* PRICE + BUTTON IN ONE ROW */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "15px",
                }}
              >
                <p style={{ fontWeight: "bold", fontSize: "18px", color: "#333" }}>
                  {property.price}
                </p>
                <button
                  style={{
                    backgroundColor: "#ff6600",
                    color: "#fff",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
   </div>
);
}
export default Properties;