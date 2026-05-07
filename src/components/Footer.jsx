export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo footer-logo">
              <span className="logo-emoji">🍌</span>
              <span>Ramu Shop</span>
            </a>

            <p>
              Delivering freshness and nutrition right to your doorstep. Your trusted
              source for everything banana.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Shop Products</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Info</h3>
            <ul>
              <li>
                <i className="fa-solid fa-location-dot"></i> 11-106 ashok nagar,kanuru, krishna, 520007
              </li>
              <li>
                <i className="fa-solid fa-phone"></i> +91 8106550247
              </li>
              <li>
                <i className="fa-solid fa-envelope"></i> ramushop@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Ramu Shop Enterprise. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}