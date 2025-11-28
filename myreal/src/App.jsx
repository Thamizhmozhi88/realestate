import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import PropertiesPage
 from './pages/houases'; // import Home from './pages/Home';
import Home from './pages/Home';
import ContactPage from './pages/countup';
import Navbar from './pages/Navbar';
import PropertyDetails from './pages/homes';

function App() {
  return (
    <>
  
    <Router>
      <Navbar /> {/* Shared navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/property" element={<PropertyDetails />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>








</>
  )
}

export default App;
