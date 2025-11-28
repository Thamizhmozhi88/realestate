import React from "react";



function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-section">
          <h1>Dream Home</h1>
           <p>
            Find your perfect home or investment property with us. We offer a
            seamless, trusted real estate experience.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>Properties</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📞 +1 (123) 456-7890</p>
          <p>✉ support@Dream Home.com</p>
          <p>🏢 123 Real Estate Avenue, Suite 100, New York, NY</p>
        </div>

        {/* Column 4 */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Dream Home. All rights reserved.</p>
        <p>Powered by Dream HomeTeam</p>
      </div>
    </footer>
  );
}

export default Footer;
