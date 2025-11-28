import React from 'react'
import homevideo from '../assets/homevdo.mp4';
import '../App.css';
import Navbar from '../pages/Navbar';
import About from './About';
import CountUpSection from './countupsection';
import Service from './service';
import TeamSection3 from './agent';
import Footer from './footer';
import Properties from './properties';



function Home() {
  return (
    <div>
      <section id="home" className="video-section">
        <video autoPlay loop muted playsInline className="bg-video">
          <source src={homevideo} type="video/mp4" />
        </video>
        <div className="overlay fade-in">
          <h1>Explore homes that</h1>
          <h2>fit your dreams</h2>
        </div>
      </section>
      <section id="about"><About /></section>

      <CountUpSection />
      <Service />
      <Properties />
      <TeamSection3 />
      <Footer />      </div>
  )
}

export default Home;
