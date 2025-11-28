import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
// import agency from '../assets/download.jpeg';
import photo from '../assets/WhatsAppImage.jpg';
import photoo from '../assets/three.jpg';
import photon from '../assets/what.jpg';
import photono from '../assets/one.jpg';

function TeamSection3() {
    const agents = [
        {
            img: photo,
            name: "John Doe",
            role: "Real Estate Agent",
        },
        {
            img: photoo,
            name: "Jane Smith",
            role: "Property Consultant",
        },
        {
            img: photono,
            name: "Mike Johnson",
            role: "Sales Manager",
         },
         {
            img:photon,
            name: "Emily Davis",
            role: "Marketing Head",
        },
    ];

    return (
        <section className="team-section">
            <h2>Our Team</h2>
            <hr/>
            <p className="subheading">Meet Our Professional Agents</p>

            <div className="team-container">
                {agents.map((agent, index) => (
                    <div className="team-card" key={index}>
                        <img src={agent.img} alt={agent.name} />
                        <h3>{agent.name}</h3>
                        <p>{agent.role}</p>
                        <div className="social-icons ">
                            <a href="#"><FaFacebookF /></a>
                            <a href="#"><FaLinkedinIn /></a>
                            <a href="#"><FaInstagram /></a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TeamSection3;


// 👩‍💼 ⿢ Our Team – 4 Agents

// TeamSection4.jsx

// import React from "react";
// import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
// import "./TeamSection.css";

// function TeamSection4() {
//   const agents = [
//     {
//       img: "agent1.jpg",
//       name: "John Doe",
//       role: "Real Estate Agent",
//     },
//     {
//       img: "agent2.jpg",
//       name: "Jane Smith",
//       role: "Property Consultant",
//     },
//     {
//       img: "agent3.jpg",
//       name: "Mike Johnson",
//       role: "Sales Manager",
//     },
//     {
//       img: "agent4.jpg",
//       name: "Emily Davis",
//       role: "Marketing Head",
//     },
//   ];

//   return (
//     <section className="team-section">
//       <h2>Our Team</h2>
//       <p className="subheading">Meet Our Agents</p>

//       <div className="team-container">
//         {agents.map((agent, index) => (
//           <div className="team-card" key={index}>
//             <img src={agent.img} alt={agent.name} />
//             <h3>{agent.name}</h3>
//             <p>{agent.role}</p>
//             <div className="social-icons">
//               <a href="#"><FaFacebookF /></a>
//               <a href="#"><FaLinkedinIn /></a>
//               <a href="#"><FaInstagram /></a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default TeamSection4;



