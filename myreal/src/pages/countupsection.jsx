
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function CountUpSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const stats = [
    { label: "Properties Sold", end: 200 },
    { label: "Happy Clients", end: 150 },
    { label: "Years Experience", end: 10 },
    { label: "Ongoing Projects", end: 50 },
  ];

  return (
    <div ref={ref} style={{
      background: "antiquewhite",
      height:"250px",
      color: "black",
      padding: "10px 10px",
      textAlign: "center",
      fontFamily: "sans-serif"
    }}>
      <h2 style={{ marginBottom: "20px", fontSize: "2rem" }}>🏡 Real Estate Achievements</h2>
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
        gap: "30px"
      }}>
        {stats.map((stat, index) => (
          <div key={index} style={{
            flex: "1 1 200px",
            // background: "#e8eaefff",
            // boxShadow:"5px 5px 3px grey",
            // borderRadius: "10px",
            padding: "25px",
            color:"grey"
          }}>
            <h1 style={{ fontSize: "3rem", margin: "0" }}>
              {inView && <CountUp start={0} end={stat.end} duration={2} />}+
            </h1>
            <p style={{ marginTop: "10px", fontSize: "1.2rem" }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CountUpSection;



// import React, { useState, useEffect } from "react";
// import CountUp from "react-countup";
// import { useInView } from 'react-intersection-observer';
// // import ScrollTrigger  "react-scroll-trigger";
// function CountUpSection() {
//   const { ref, inView } = useInView({
//     triggerOnce: true, // only trigger once
//     threshold: 0.5,     // 50% of the element must be visible
//   });


//   // const [countOn, setCountOn] = useState(false);
//   // useEffect(() => {
//   // Trigger count when component mounts
//   // setCountOn(true);
//   // }, []);

//   return (
//     <>
//       <div ref={ref} style={{ height: '100px', fontSize: '50px', width: '100%', background: 'blue', color: 'white', padding: '10px' }}>
//         {inView && <CountUp start={0} end={200} duration={3} delay={0} />}+

//       </div>
//     </>
//   );
// }
// export default CountUpSection;