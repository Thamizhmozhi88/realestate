import React, { useState } from "react";
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaSearch } from "react-icons/fa";
import one from '../assets/home1.jpg';
import two from '../assets/home2.jpg';
import three from '../assets/home3.jpg';
import four from '../assets/home4.jpg';
import five from '../assets/home5.jpg';
import six from '../assets/home6.jpg';
import seven from '../assets/home7.jpg';
import eight from '../assets/home8.jpg';
import nine from '../assets/home8.jpg';
import ten from '../assets/home10.jpg';
import eleven from '../assets/home11.jpg';
import twelve from '../assets/home12.jpg';
import Navbar from "./Navbar";
import Footer from "./footer";


function PropertiesPage() {
  const [search, setSearch] = useState("");

  const properties = [
    // Chennai Houses
    {
      id: 1,
      title: "Green Garden House",
      location: "Chennai",
      beds: 3,
      baths: 2,
      area: "2200 sqft",
      price: "₹65,00,000",
      img: one,
    },
    {
      id: 2,
      title: "Modern Family House",
      location: "Chennai",
      beds: 4,
      baths: 3,
      area: "2800 sqft",
      price: "₹75,00,000", img: two,

    },
    {
      id: 3,
      title: "Cozy Budget Home",
      location: "Chennai",
      beds: 2,
      baths: 2,
      area: "1500 sqft",
      price: "₹45,00,000", img: three,

    },
    {
      id: 4,
      title: "Elegant Corner House",
      location: "Chennai",
      beds: 3,
      baths: 3,
      area: "2300 sqft",
      price: "₹68,00,000",
      img: four,
    },

    // Coimbatore Houses
    {
      id: 5,
      title: "Classic Heritage Home",
      location: "Coimbatore",
      beds: 3,
      baths: 2,
      area: "2100 sqft",
      price: "₹60,00,000", img: five,
    },
    {
      id: 6,
      title: "Lake View House",
      location: "Coimbatore",
      beds: 4,
      baths: 3,
      area: "3000 sqft",
      price: "₹82,00,000",
      img: six,
    },
    {
      id: 7,
      title: "Simple Suburban Home",
      location: "Coimbatore",
      beds: 2,
      baths: 2,
      area: "1600 sqft",
      price: "₹50,00,000",
      img: seven,
    },
    {
      id: 8,
      title: "Bright Family Home",
      location: "Coimbatore",
      beds: 3,
      baths: 3,
      area: "2400 sqft",
      price: "₹70,00,000",
      img: eight,
    },

    // Madurai Houses
    {
      id: 9,
      title: "Peaceful Suburb Home",
      location: "Madurai",
      beds: 3,
      baths: 2,
      area: "2000 sqft",
      price: "₹58,00,000",
      img: nine,
    },
    {
      id: 10,
      title: "Rustic Brick Home",
      location: "Madurai",
      beds: 4,
      baths: 3,
      area: "2800 sqft",
      price: "₹78,00,000",
      img: ten,
    },
    {
      id: 11,
      title: "Elegant White Home",
      location: "Madurai",
      beds: 3,
      baths: 2,
      area: "2200 sqft",
      price: "₹66,00,000",
      img: eleven,
    },
    {
      id: 12,
      title: "Corner Green House",
      location: "Madurai",
      beds: 2,
      baths: 2,
      area: "1800 sqft",
      price: "₹52,00,000",
      img: twelve,
    },
  ];

  const filtered = properties.filter((p) =>
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#fdf6f0" }}>
    <Navbar style={{backgroundColor:"#fdf6f0"}}/>  {/* Navbar */}
      
      {/* <nav
        style={{
          backgroundColor: "#d9d0ccff",
          color: "#1e1c1cff",
          padding: "20px 40px",
          display: "flex",fontweight:"700",fontsize:"55px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0 ,fontweight:"700",fontsize:"55px",}}>Dream Homes</h2>
        <div>
          <a href="#" style={{ color: "#fff", marginRight: "20px", textDecoration: "none" }}>
            Home
          </a>
          <a href="#" style={{ color: "#fff", marginRight: "20px", textDecoration: "none" }}>
            Properties
          </a>
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Contact
          </a>
        </div>
      </nav> */}

      {/* Search Bar */}
      <div style={{ textAlign: "center",padding:"40px", margin: "80px 0 0 0" }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <input
            type="text"
            placeholder="Search by location (e.g., Chennai)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "20px 20px 20px 50px",
              width: "700px",
              borderRadius: "35px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <FaSearch style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", color: "#ccc" }} />
        </div>
      </div>

      {/* Property Grid */}
      <div style={{ padding: "20px" }}>
        <h2 style={{ fontSize: "38px", textAlign: "center", marginTop:"20px",marginBottom: "70px" }}>
          Properties You'll Love
        </h2>
        <div
          style={{    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px 28px",
    justifyContent: "center",
    maxWidth: "1100px",
    margin: "0 auto",
    //             display: "grid",
    // gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    // gap: "24px",
    // justifyContent: "center",

            // display: "grid",alignItems:"center",
            // gridTemplateColumns: "repeat(320px, 1fr)",
            // gap: "30px 20px",
          }}
        >
          {filtered.map((property) => (
            <div
              key={property.id}
              style={{
                backgroundColor: "#fff",
                borderRadius: "10px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                overflow: "hidden", maxWidth: "100%",
              }}
            >
              <img
                src={property.img}
                alt={property.title}
                style={{ width: "100%", height: "180px", objectFit: "cover" }}
              />
              <div style={{ padding: "10px" }}>
                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>{property.title}</h3>
                <p style={{ margin: "4px 0", color: "#605b5bff", display: "flex", alignItems: "center" }}>
                  <FaMapMarkerAlt style={{ marginRight: "6px", color: "#2353c1ff" }} />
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
                    <FaBed style={{ marginRight: "6px", color: "#8c8681ff" }} /> {property.beds}
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FaBath style={{ marginRight: "6px", color: "#75706dff" }} /> {property.baths}
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FaRulerCombined style={{ marginRight: "6px", color: "#86817eff" }} /> {property.area}
                  </div>
                </div>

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
  <Footer/>  </div>
      );
};

export default PropertiesPage;
