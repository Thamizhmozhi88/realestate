import React from 'react';import { SlActionRedo } from "react-icons/sl";
import { TiArrowForward } from "react-icons/ti";
import aboutimg from '../assets/about.jpg';import { TfiAngleDoubleRight } from "react-icons/tfi";
import { TfiArrowRight } from "react-icons/tfi";

function About() {
  return (
<section id='about' className='about'>
    <div className='one'><img src={aboutimg} alt="img" className="about-img"/></div>
    <div className='two'><h2>WHO WE ARE</h2>
    <h1 >We help clients buy  and sell </h1>
    <h1>houses since 1989</h1>
    <p className='para'>Welcome to Real Estate, your trusted partner in the world of real estate. With a passion for connecting people with their dream properties, we are dedicated to providing exceptional service and delivering outstanding results</p>
    {/* <button className='btna'>VIEW MORE  */}
        {/* <TiArrowForward /> */}
        {/* <span className='icon'> <TfiAngleDoubleRight /></span> */}
         {/* <TfiArrowRight /> */}
         {/* <SlActionRedo /> */}
{/* </button>   */}    <button style={{
      fontWeight: 'bold',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 16px',
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',marginTop:'30px',
      cursor: 'pointer'
    }}>
      View More
      <TfiAngleDoubleRight style={{ fontSize: '1.2em' }} />
    </button>

  </div>
</section>
  )
}

export default About;
