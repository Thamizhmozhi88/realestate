import React from 'react';

import { TiArrowForward, TiArrowRight } from "react-icons/ti";


import { TfiArrowRight } from "react-icons/tfi";

function Service() {
    const services = [
  {
    title: 'Affordable Property Taxes',
    description: 'We help you save money by offering affordable property tax solutions.',
    icon: '💰',
  },
  {
    title: 'Guaranteed Quality Homes',
    description: 'We ensure top-notch quality in every home we offer.',
    icon: '🏠',
  },
  {
    title: 'Fast and Easy Process',
    description: 'Our streamlined process makes buying a home quick and easy.',
    icon: '⚡',
  },
  {
    title: 'Extensive Listings',
    description: 'Explore our wide range of property listings to find your dream home.',
    icon: '📋',
  },
];
  return (
          <section className="services-section">
      <h2>Our Services</h2>
      <p>Enhance your property listings and videos with accurate and engaging subtitles</p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
                      </div>
        ))}
      </div>
      <button className="explore-btn">Explore
         <TiArrowRight  style={{fontSize:'20px',fontWeight:'100',alignItems:'center'}}/> 
      </button>
    </section>


  )
}

export default Service;
